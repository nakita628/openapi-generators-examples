import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ReplaceAllObjectsWithTransformationResponseSchema, ScopeTypeSchema } from '../components'

const t = initTRPC.create()

export const replaceAllObjectsWithTransformationRouter = t.router({
  getReplaceAllObjectsWithTransformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String,
          objects: Schema.Array(Schema.Struct({})),
          batchSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
          scopes: Schema.optionalKey(Schema.Array(ScopeTypeSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReplaceAllObjectsWithTransformationResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
