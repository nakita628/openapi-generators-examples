import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchRequestSchema, BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatch: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': type("'body' | 'headers' | 'status_code'").array(),
        'data?': BatchRequestSchema,
      }),
    )
    .output(type({ 'data?': type(BatchResponseSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
