import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrandedFoodObjectSchema, IngredientObjectSchema } from '../components'

const t = initTRPC.create()

export const foodRouter = t.router({
  getFoodBrandedBarcodePhp: t.procedure
    .input(type({ code: 'string' }))
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodBrandedNamePhp: t.procedure
    .input(
      type({
        name: 'string',
        'limit?': '1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10',
        'page?': 'number.integer',
      }),
    )
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodBrandedSearchPhp: t.procedure
    .input(
      type({
        'allergen?': 'string',
        'brand?': 'string',
        'category?': 'string',
        'country?': 'string',
        'diet?': "'Vegan' | 'Vegetarian' | 'Gluten Free'",
        'ingredient?': 'string',
        'keyword?': 'string',
        'mineral?': 'string',
        'nutrient?': 'string',
        'palm_oil?': 'string',
        'trace?': 'string',
        'vitamin?': 'string',
        'limit?': '1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10',
        'page?': 'number.integer',
      }),
    )
    .output(BrandedFoodObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFoodIngredientSearchPhp: t.procedure
    .input(type({ find: 'string', 'limit?': '1 | 2 | 3' }))
    .output(IngredientObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
