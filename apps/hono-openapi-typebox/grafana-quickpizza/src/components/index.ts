import { Type, type Static } from 'typebox'

export const DoughSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1] })),
    name: Type.Optional(Type.String({ examples: ['Traditional'] })),
    caloriesPerSlice: Type.Optional(Type.Integer({ examples: [200] })),
  },
  { ref: 'Dough' },
)

export type Dough = Static<typeof DoughSchema>

export const IngredientSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1] })),
    name: Type.Optional(Type.String({ examples: ['Extra Virgin Olive Oil'] })),
    caloriesPerSlice: Type.Optional(Type.Integer({ examples: [120] })),
    vegetarian: Type.Optional(Type.Boolean({ examples: [true] })),
  },
  { ref: 'Ingredient' },
)

export type Ingredient = Static<typeof IngredientSchema>

export const PizzaSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1] })),
    name: Type.Optional(Type.String({ maxLength: 64, examples: ['The Savory Margherita'] })),
    dough: Type.Optional(DoughSchema),
    ingredients: Type.Optional(Type.Array(IngredientSchema)),
    tool: Type.Optional(
      Type.String({ description: 'Tool used to make the pizza', examples: ['Wood Fired Oven'] }),
    ),
  },
  { ref: 'Pizza' },
)

export type Pizza = Static<typeof PizzaSchema>

export const PizzaRecommendationSchema = Type.Object(
  {
    pizza: Type.Optional(PizzaSchema),
    calories: Type.Optional(
      Type.Integer({ description: 'Total calories per slice', examples: [505] }),
    ),
    vegetarian: Type.Optional(
      Type.Boolean({ description: 'Whether the pizza is vegetarian', examples: [true] }),
    ),
  },
  { ref: 'PizzaRecommendation' },
)

export type PizzaRecommendation = Static<typeof PizzaRecommendationSchema>

export const RatingSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ examples: [1], readOnly: true })),
    stars: Type.Integer({
      minimum: 1,
      maximum: 5,
      description: 'Rating score (1-5)',
      examples: [5],
    }),
    pizza_id: Type.Integer({ description: 'ID of the pizza being rated', examples: [1] }),
  },
  { ref: 'Rating' },
)

export type Rating = Static<typeof RatingSchema>

export const RestrictionsSchema = Type.Object(
  {
    maxCaloriesPerSlice: Type.Optional(
      Type.Integer({ description: 'Maximum calories per slice', examples: [800], default: 1000 }),
    ),
    mustBeVegetarian: Type.Optional(
      Type.Boolean({
        description: 'Whether the pizza must be vegetarian',
        examples: [true],
        default: false,
      }),
    ),
    excludedIngredients: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Ingredients to exclude',
        examples: [['anchovies', 'bacon']],
      }),
    ),
    excludedTools: Type.Optional(
      Type.Array(Type.String(), { description: 'Tools to exclude', examples: [[]] }),
    ),
    maxNumberOfToppings: Type.Optional(
      Type.Integer({ description: 'Maximum number of toppings', examples: [4], default: 5 }),
    ),
    minNumberOfToppings: Type.Optional(
      Type.Integer({ description: 'Minimum number of toppings', examples: [2], default: 3 }),
    ),
    customName: Type.Optional(
      Type.String({
        maxLength: 64,
        description: 'Custom name for the pizza',
        examples: ['My Special Pizza'],
      }),
    ),
  },
  { ref: 'Restrictions' },
)

export type Restrictions = Static<typeof RestrictionsSchema>

export const AuthTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'Authorization',
  description: 'Authorization token header with format "Token {16 chars}"',
}
