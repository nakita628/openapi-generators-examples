import { t, type UnwrapSchema } from 'elysia'

export const FoodModel = {
  getFoodQuery: t.Object({ uid: t.String(), apiKey: t.Optional(t.String()) }),
  getFoodSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    apiKey: t.Optional(t.String()),
  }),
  postFoodSearchQuery: t.Object({
    pageNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    pageSize: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort: t.Optional(t.String()),
    apiKey: t.Optional(t.String()),
  }),
  postFoodSearchBody: t.Object({
    name: t.Optional(t.String({ description: 'Food name' })),
    earthlyOrigin: t.Optional(
      t.BooleanString({ description: 'Whether it should be of earthly origin' }),
    ),
    dessert: t.Optional(t.BooleanString({ description: 'Whether it should be a dessert' })),
    fruit: t.Optional(t.BooleanString({ description: 'Whether it should be a fruit' })),
    herbOrSpice: t.Optional(
      t.BooleanString({ description: 'Whether it should be an herb or a spice' }),
    ),
    sauce: t.Optional(t.BooleanString({ description: 'Whether it should be a sauce' })),
    soup: t.Optional(t.BooleanString({ description: 'Whether it should be a soup' })),
    beverage: t.Optional(t.BooleanString({ description: 'Whether it should be a beverage' })),
    alcoholicBeverage: t.Optional(
      t.BooleanString({ description: 'Whether it should be an alcoholic beverage' }),
    ),
    juice: t.Optional(t.BooleanString({ description: 'Whether it should be a juice' })),
    tea: t.Optional(t.BooleanString({ description: 'Whether it should be a tea' })),
  }),
} as const

export type FoodModel = { [k in keyof typeof FoodModel]: UnwrapSchema<(typeof FoodModel)[k]> }
