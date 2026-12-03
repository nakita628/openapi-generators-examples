import { t } from 'elysia'

export const DoughSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  name: t.Optional(t.String({ example: 'Traditional' })),
  caloriesPerSlice: t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
})

export const IngredientSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  name: t.Optional(t.String({ example: 'Extra Virgin Olive Oil' })),
  caloriesPerSlice: t.Optional(t.Integer({ maximum: 9007199254740991, example: 120 })),
  vegetarian: t.Optional(t.Boolean({ example: true })),
})

export const PizzaSchema = t.Object({
  id: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1 })),
  name: t.Optional(t.String({ maxLength: 64, example: 'The Savory Margherita' })),
  dough: t.Optional(DoughSchema),
  ingredients: t.Optional(t.Array(IngredientSchema)),
  tool: t.Optional(
    t.String({ example: 'Wood Fired Oven', description: 'Tool used to make the pizza' }),
  ),
})

export const PizzaRecommendationSchema = t.Object({
  pizza: t.Optional(PizzaSchema),
  calories: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 505, description: 'Total calories per slice' }),
  ),
  vegetarian: t.Optional(
    t.Boolean({ example: true, description: 'Whether the pizza is vegetarian' }),
  ),
})

export const RatingSchema = t.Object({
  id: t.ReadonlyOptional(
    t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1, readOnly: true }),
  ),
  stars: t.Integer({ minimum: 1, maximum: 5, example: 5, description: 'Rating score (1-5)' }),
  pizza_id: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    example: 1,
    description: 'ID of the pizza being rated',
  }),
})

export const RestrictionsSchema = t.Object({
  maxCaloriesPerSlice: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 800,
      description: 'Maximum calories per slice',
      default: 1000,
    }),
  ),
  mustBeVegetarian: t.Optional(
    t.Boolean({
      example: true,
      description: 'Whether the pizza must be vegetarian',
      default: false,
    }),
  ),
  excludedIngredients: t.Optional(
    t.Array(t.String(), { example: ['anchovies', 'bacon'], description: 'Ingredients to exclude' }),
  ),
  excludedTools: t.Optional(t.Array(t.String(), { example: [], description: 'Tools to exclude' })),
  maxNumberOfToppings: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 4,
      description: 'Maximum number of toppings',
      default: 5,
    }),
  ),
  minNumberOfToppings: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 2,
      description: 'Minimum number of toppings',
      default: 3,
    }),
  ),
  customName: t.Optional(
    t.String({
      maxLength: 64,
      example: 'My Special Pizza',
      description: 'Custom name for the pizza',
    }),
  ),
})
