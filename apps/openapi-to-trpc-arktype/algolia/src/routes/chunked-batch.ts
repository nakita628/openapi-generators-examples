import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ActionSchema, BatchResponseSchema } from '../components'

const t = initTRPC.create()

export const chunkedBatchRouter = t.router({
  getChunkedBatch: t.procedure
    .input(
      type({
        indexName: 'string',
        objects: type(type({})).array(),
        'action?': ActionSchema,
        'waitForTasks?': 'boolean',
        'batchSize?': 'number.integer',
      }),
    )
    .output(type(BatchResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
