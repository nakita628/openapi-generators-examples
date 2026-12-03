import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ArrayOfBatchSchema, BatchSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  getBatch: t.procedure.output(ArrayOfBatchSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postBatch: t.procedure
    .input(
      type({
        domains: 'string[]',
        operation: "'whois' | 'check'",
        'options?': type({ 'format?': "'raw' | 'formatted' | 'json'" }),
      }),
    )
    .output(BatchSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBatchId: t.procedure
    .input(type({ id: 'string' }))
    .output(BatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBatchId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
