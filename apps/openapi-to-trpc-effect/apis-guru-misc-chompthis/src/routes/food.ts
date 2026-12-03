import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrandedFoodObjectSchema, IngredientObjectSchema } from '../components'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFoodBrandedBarcodePhp: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ code: Schema.String })))
    .output(Schema.toStandardSchemaV1(BrandedFoodObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodBrandedNamePhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          limit: Schema.optionalKey(Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandedFoodObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodBrandedSearchPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          allergen: Schema.optionalKey(Schema.String),
          brand: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
          country: Schema.optionalKey(Schema.String),
          diet: Schema.optionalKey(Schema.Literals(['Vegan', 'Vegetarian', 'Gluten Free'])),
          ingredient: Schema.optionalKey(Schema.String),
          keyword: Schema.optionalKey(Schema.String),
          mineral: Schema.optionalKey(Schema.String),
          nutrient: Schema.optionalKey(Schema.String),
          palm_oil: Schema.optionalKey(Schema.String),
          trace: Schema.optionalKey(Schema.String),
          vitamin: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Literals([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandedFoodObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientSearchPhp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          find: Schema.String,
          limit: Schema.optionalKey(Schema.Literals([1, 2, 3])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IngredientObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
