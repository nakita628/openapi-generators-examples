import { t, type UnwrapSchema } from 'elysia'

export const FoodModel = {
  getFoodBrandedBarcodePhpQuery: t.Object({ code: t.String() }),
  getFoodBrandedNamePhpQuery: t.Object({
    name: t.String(),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
            ]),
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], { default: undefined }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getFoodBrandedSearchPhpQuery: t.Object({
    allergen: t.Optional(t.String()),
    brand: t.Optional(t.String()),
    category: t.Optional(t.String()),
    country: t.Optional(t.String()),
    diet: t.Optional(t.UnionEnum(['Vegan', 'Vegetarian', 'Gluten Free'], { default: undefined })),
    ingredient: t.Optional(t.String()),
    keyword: t.Optional(t.String()),
    mineral: t.Optional(t.String()),
    nutrient: t.Optional(t.String()),
    palm_oil: t.Optional(t.String()),
    trace: t.Optional(t.String()),
    vitamin: t.Optional(t.String()),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([
              t.Literal('1'),
              t.Literal('2'),
              t.Literal('3'),
              t.Literal('4'),
              t.Literal('5'),
              t.Literal('6'),
              t.Literal('7'),
              t.Literal('8'),
              t.Literal('9'),
              t.Literal('10'),
            ]),
            t.UnionEnum([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], { default: undefined }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 =>
          typeof v === 'string' ? JSON.parse(v) : v,
        )
        .Encode((v) => v),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  getFoodIngredientSearchPhpQuery: t.Object({
    find: t.String(),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('1'), t.Literal('2'), t.Literal('3')]),
            t.UnionEnum([1, 2, 3], { default: undefined }),
          ]),
        )
        .Decode((v): 1 | 2 | 3 => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
  }),
} as const

export type FoodModel = { [k in keyof typeof FoodModel]: UnwrapSchema<(typeof FoodModel)[k]> }
