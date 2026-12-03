import * as v from 'valibot'

export const DoughSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Traditional'] })),
      caloriesPerSlice: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
    }),
  ),
  v.metadata({ ref: 'Dough' }),
)

export type Dough = v.InferOutput<typeof DoughSchema>

export const IngredientSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['Extra Virgin Olive Oil'] })),
      caloriesPerSlice: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [120] })),
      vegetarian: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    }),
  ),
  v.metadata({ ref: 'Ingredient' }),
)

export type Ingredient = v.InferOutput<typeof IngredientSchema>

export const PizzaSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.metadata({ examples: ['The Savory Margherita'] }),
      ),
      dough: DoughSchema,
      ingredients: v.array(IngredientSchema),
      tool: v.pipe(
        v.string(),
        v.description('Tool used to make the pizza'),
        v.metadata({ examples: ['Wood Fired Oven'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'Pizza' }),
)

export type Pizza = v.InferOutput<typeof PizzaSchema>

export const PizzaRecommendationSchema = v.pipe(
  v.partial(
    v.object({
      pizza: PizzaSchema,
      calories: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total calories per slice'),
        v.metadata({ examples: [505] }),
      ),
      vegetarian: v.pipe(
        v.boolean(),
        v.description('Whether the pizza is vegetarian'),
        v.metadata({ examples: [true] }),
      ),
    }),
  ),
  v.metadata({ ref: 'PizzaRecommendation' }),
)

export type PizzaRecommendation = v.InferOutput<typeof PizzaRecommendationSchema>

export const RatingSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [1], readOnly: true }),
      ),
    ),
    stars: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)),
      v.description('Rating score (1-5)'),
      v.metadata({ examples: [5] }),
    ),
    pizza_id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('ID of the pizza being rated'),
      v.metadata({ examples: [1] }),
    ),
  }),
  v.metadata({ ref: 'Rating' }),
)

export type Rating = v.InferOutput<typeof RatingSchema>

export const RestrictionsSchema = v.pipe(
  v.object({
    maxCaloriesPerSlice: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 1000),
      v.description('Maximum calories per slice'),
      v.metadata({ examples: [800] }),
    ),
    mustBeVegetarian: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Whether the pizza must be vegetarian'),
      v.metadata({ examples: [true] }),
    ),
    excludedIngredients: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Ingredients to exclude'),
        v.metadata({ examples: [['anchovies', 'bacon']] }),
      ),
    ),
    excludedTools: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Tools to exclude'),
        v.metadata({ examples: [[]] }),
      ),
    ),
    maxNumberOfToppings: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 5),
      v.description('Maximum number of toppings'),
      v.metadata({ examples: [4] }),
    ),
    minNumberOfToppings: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 3),
      v.description('Minimum number of toppings'),
      v.metadata({ examples: [2] }),
    ),
    customName: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(64)),
        v.description('Custom name for the pizza'),
        v.metadata({ examples: ['My Special Pizza'] }),
      ),
    ),
  }),
  v.metadata({ ref: 'Restrictions' }),
)

export type Restrictions = v.InferOutput<typeof RestrictionsSchema>

export const AuthTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'Authorization token header with format "Token {16 chars}"',
}
