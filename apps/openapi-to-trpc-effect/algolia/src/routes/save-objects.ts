import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const saveObjectsRouter = t.router({
  getSaveObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String,
          objects: Schema.Array(Schema.Struct({})),
          waitForTasks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          batchSize: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
          requestOptions: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BatchResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
