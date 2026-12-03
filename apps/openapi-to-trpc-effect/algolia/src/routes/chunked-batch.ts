import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ActionSchema, BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const chunkedBatchRouter = t.router({
  getChunkedBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String,
          objects: Schema.Array(Schema.Struct({})),
          action: Schema.optionalKey(ActionSchema),
          waitForTasks: Schema.optionalKey(Schema.Boolean),
          batchSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BatchResponseSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
