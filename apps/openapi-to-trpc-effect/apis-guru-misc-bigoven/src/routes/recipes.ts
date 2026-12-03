import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          any_kw: Schema.optionalKey(Schema.String),
          folder: Schema.optionalKey(Schema.String),
          coll: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          filter: Schema.optionalKey(Schema.String),
          title_kw: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          username: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          photos: Schema.optionalKey(Schema.Boolean),
          boostmine: Schema.optionalKey(Schema.Boolean),
          include_cat: Schema.optionalKey(Schema.String),
          exclude_cat: Schema.optionalKey(Schema.String),
          include_primarycat: Schema.optionalKey(Schema.String),
          exclude_primarycat: Schema.optionalKey(Schema.String),
          include_ing: Schema.optionalKey(Schema.String),
          exclude_ing: Schema.optionalKey(Schema.String),
          cuisine: Schema.optionalKey(Schema.String),
          db: Schema.optionalKey(Schema.String),
          userset: Schema.optionalKey(Schema.String),
          servingsMin: Schema.optionalKey(Schema.Number),
          totalMins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxIngredients: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minIngredients: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          vtn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          vgn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          chs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          glf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ntf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          dyf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sff: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          slf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tnf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          wmf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rmf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cps: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          champion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          synonyms: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRandom: t.procedure
    .output(Schema.toStandardSchemaV1(BigOvenModelAPIRecipeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRaves: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelRecipeInfoReviewTuple2Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesRecentviews: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BigOvenModelRecipeInfoDateTuple2Schema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesTop25random: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          any_kw: Schema.optionalKey(Schema.String),
          folder: Schema.optionalKey(Schema.String),
          coll: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          filter: Schema.optionalKey(Schema.String),
          title_kw: Schema.optionalKey(Schema.String),
          userId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          username: Schema.optionalKey(Schema.String),
          token: Schema.optionalKey(Schema.String),
          photos: Schema.optionalKey(Schema.Boolean),
          boostmine: Schema.optionalKey(Schema.Boolean),
          include_cat: Schema.optionalKey(Schema.String),
          exclude_cat: Schema.optionalKey(Schema.String),
          include_primarycat: Schema.optionalKey(Schema.String),
          exclude_primarycat: Schema.optionalKey(Schema.String),
          include_ing: Schema.optionalKey(Schema.String),
          exclude_ing: Schema.optionalKey(Schema.String),
          cuisine: Schema.optionalKey(Schema.String),
          db: Schema.optionalKey(Schema.String),
          userset: Schema.optionalKey(Schema.String),
          servingsMin: Schema.optionalKey(Schema.Number),
          totalMins: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          maxIngredients: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minIngredients: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          vtn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          vgn: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          chs: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          glf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          ntf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          dyf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          sff: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          slf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          tnf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          wmf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          rmf: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          cps: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          champion: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          synonyms: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecipesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          prefetch: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(API2ModelsRecipesRecipeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
