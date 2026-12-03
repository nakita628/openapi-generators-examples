import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { WatchResponseSchema } from '../components'

const t = initTRPC.create()

export const partialUpdateObjectsWithTransformationRouter = t.router({
  postPartialUpdateObjectsWithTransformation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String,
          objects: Schema.Array(Schema.Struct({})),
          createIfNotExists: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          waitForTasks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          batchSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
          requestOptions: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WatchResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
