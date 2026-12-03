import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  API2ModelsRecipesRecipeResponseSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
  BigOvenModelAPIRecipeSchema,
  BigOvenModelRecipeInfoDateTuple2Schema,
  BigOvenModelRecipeInfoReviewTuple2Schema,
} from '../components'

const t = initTRPC.create()

export const recipesRouter = t.router({
  getRecipes: t.procedure
    .input(
      type({
        'any_kw?': 'string',
        'folder?': 'string',
        'coll?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'title_kw?': 'string',
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string',
        'token?': 'string',
        'photos?': 'boolean',
        'boostmine?': 'boolean',
        'include_cat?': 'string',
        'exclude_cat?': 'string',
        'include_primarycat?': 'string',
        'exclude_primarycat?': 'string',
        'include_ing?': 'string',
        'exclude_ing?': 'string',
        'cuisine?': 'string',
        'db?': 'string',
        'userset?': 'string',
        'servingsMin?': 'number',
        'totalMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxIngredients?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minIngredients?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'vtn?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'vgn?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'chs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'glf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ntf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'dyf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sff?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'slf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tnf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'wmf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rmf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'champion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'synonyms?': 'boolean',
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRandom: t.procedure.output(BigOvenModelAPIRecipeSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecipesRaves: t.procedure
    .input(
      type({
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BigOvenModelRecipeInfoReviewTuple2Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRecentviews: t.procedure
    .input(
      type({
        'pg?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rpp?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(BigOvenModelRecipeInfoDateTuple2Schema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesTop25random: t.procedure
    .input(
      type({
        'any_kw?': 'string',
        'folder?': 'string',
        'coll?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filter?': 'string',
        'title_kw?': 'string',
        'userId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'username?': 'string',
        'token?': 'string',
        'photos?': 'boolean',
        'boostmine?': 'boolean',
        'include_cat?': 'string',
        'exclude_cat?': 'string',
        'include_primarycat?': 'string',
        'exclude_primarycat?': 'string',
        'include_ing?': 'string',
        'exclude_ing?': 'string',
        'cuisine?': 'string',
        'db?': 'string',
        'userset?': 'string',
        'servingsMin?': 'number',
        'totalMins?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'maxIngredients?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'minIngredients?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'vtn?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'vgn?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'chs?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'glf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'ntf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'dyf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sff?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'slf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'tnf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'wmf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'rmf?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'cps?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'champion?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'synonyms?': 'boolean',
      }),
    )
    .output(BigOvenModelAPI2RecipeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesId: t.procedure
    .input(
      type({
        id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'prefetch?': 'boolean',
      }),
    )
    .output(API2ModelsRecipesRecipeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
