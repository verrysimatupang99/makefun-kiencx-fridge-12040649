import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `Golden Crouton Egg Hash

Ingredients (serves 1):
2 slices wholemeal bread (70g), cut into 2cm cubes
20g butter
120g frozen peas
1 small garlic clove, grated
1/4 tsp salt
1/8 tsp black pepper
3 large eggs
25g cheddar, grated
100g Greek yogurt
1/4 tsp chilli flakes

1. Stir the yogurt with half the garlic, a pinch of the salt and the chilli flakes; set aside.
2. Melt the butter in a large frying pan over medium-high. Fry the bread for 3 minutes, turning often, until golden and crisp; remove to a plate.
3. Add the peas, remaining garlic and salt, plus the pepper. Cook for 2 minutes, lightly crushing a few, until bright green and hot.
4. Beat the eggs in a mug; pour into the pan. Cook for 90 seconds over medium heat, pulling set egg from the edges to the centre. Fold in the cheddar and half the bread; cook 30 seconds more, until just set.
5. Tip onto a plate; spoon over the chilli-garlic yogurt and top with the remaining crisp croutons.

About 45g protein per serving. One pan, 9 minutes.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');
