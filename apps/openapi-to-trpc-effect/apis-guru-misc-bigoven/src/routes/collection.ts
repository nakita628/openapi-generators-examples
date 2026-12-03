import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BigOvenModelAPI2CollectionInfoSchema,
  BigOvenModelAPI2RecipeSearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const collectionRouter = t.router({
  getCollectionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt32()),
          rpp: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          pg: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          test: Schema.optionalKey(Schema.Boolean),
          sessionForLogging: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2RecipeSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCollectionIdMeta: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .output(Schema.toStandardSchemaV1(BigOvenModelAPI2CollectionInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
