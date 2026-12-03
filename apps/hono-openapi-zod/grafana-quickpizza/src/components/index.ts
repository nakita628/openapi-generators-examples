import * as z from 'zod'

export const DoughSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Traditional'] })
      .exactOptional(),
    caloriesPerSlice: z
      .int()
      .meta({ examples: [200] })
      .exactOptional(),
  })
  .meta({ ref: 'Dough' })

export type Dough = z.infer<typeof DoughSchema>

export const IngredientSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Extra Virgin Olive Oil'] })
      .exactOptional(),
    caloriesPerSlice: z
      .int()
      .meta({ examples: [120] })
      .exactOptional(),
    vegetarian: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'Ingredient' })

export type Ingredient = z.infer<typeof IngredientSchema>

export const PizzaSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1] })
      .exactOptional(),
    name: z
      .string()
      .max(64)
      .meta({ examples: ['The Savory Margherita'] })
      .exactOptional(),
    dough: DoughSchema.exactOptional(),
    ingredients: z.array(IngredientSchema).exactOptional(),
    tool: z
      .string()
      .meta({ description: 'Tool used to make the pizza', examples: ['Wood Fired Oven'] })
      .exactOptional(),
  })
  .meta({ ref: 'Pizza' })

export type Pizza = z.infer<typeof PizzaSchema>

export const PizzaRecommendationSchema = z
  .object({
    pizza: PizzaSchema.exactOptional(),
    calories: z
      .int()
      .meta({ description: 'Total calories per slice', examples: [505] })
      .exactOptional(),
    vegetarian: z
      .boolean()
      .meta({ description: 'Whether the pizza is vegetarian', examples: [true] })
      .exactOptional(),
  })
  .meta({ ref: 'PizzaRecommendation' })

export type PizzaRecommendation = z.infer<typeof PizzaRecommendationSchema>

export const RatingSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [1], readOnly: true })
      .exactOptional(),
    stars: z
      .int()
      .min(1)
      .max(5)
      .meta({ description: 'Rating score (1-5)', examples: [5] }),
    pizza_id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'ID of the pizza being rated', examples: [1] }),
  })
  .meta({ ref: 'Rating' })

export type Rating = z.infer<typeof RatingSchema>

export const RestrictionsSchema = z
  .object({
    maxCaloriesPerSlice: z
      .int()
      .default(1000)
      .meta({ description: 'Maximum calories per slice', examples: [800] })
      .exactOptional(),
    mustBeVegetarian: z
      .boolean()
      .default(false)
      .meta({ description: 'Whether the pizza must be vegetarian', examples: [true] })
      .exactOptional(),
    excludedIngredients: z
      .array(z.string())
      .meta({ description: 'Ingredients to exclude', examples: [['anchovies', 'bacon']] })
      .exactOptional(),
    excludedTools: z
      .array(z.string())
      .meta({ description: 'Tools to exclude', examples: [[]] })
      .exactOptional(),
    maxNumberOfToppings: z
      .int()
      .default(5)
      .meta({ description: 'Maximum number of toppings', examples: [4] })
      .exactOptional(),
    minNumberOfToppings: z
      .int()
      .default(3)
      .meta({ description: 'Minimum number of toppings', examples: [2] })
      .exactOptional(),
    customName: z
      .string()
      .max(64)
      .meta({ description: 'Custom name for the pizza', examples: ['My Special Pizza'] })
      .exactOptional(),
  })
  .meta({ ref: 'Restrictions' })

export type Restrictions = z.infer<typeof RestrictionsSchema>

export const AuthTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'Authorization token header with format "Token {16 chars}"',
}
