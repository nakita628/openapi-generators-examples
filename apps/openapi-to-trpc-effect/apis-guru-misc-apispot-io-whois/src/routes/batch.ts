import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ArrayOfBatchSchema, BatchSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  getBatch: t.procedure.output(Schema.toStandardSchemaV1(ArrayOfBatchSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          domains: Schema.Array(Schema.String).annotate({
            jsonSchemaExamples: [['foo.com', 'foo.net', 'foo.io']],
          }),
          operation: Schema.Literals(['whois', 'check']),
          options: Schema.optionalKey(
            Schema.Struct({
              format: Schema.optionalKey(Schema.Literals(['raw', 'formatted', 'json'])),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
