import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const deleteObjectsRouter = t.router({
  postDeleteObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          indexName: Schema.String,
          objectIDs: Schema.Array(Schema.String),
          waitForTasks: Schema.optionalKey(Schema.Boolean),
          batchSize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          requestOptions: Schema.optionalKey(Schema.Struct({})),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(BatchResponseSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
