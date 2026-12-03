import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchGetStreamKeyResponseSchema, StreamKeyArnSchema } from '../components'

const t = initTRPC.create()

export const BatchGetStreamKeyRouter = t.router({
  postBatchGetStreamKey: t.procedure
    .input(
      type({
        arns: type(type(StreamKeyArnSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Array of ARNs, one per stream key.'),
      }),
    )
    .output(BatchGetStreamKeyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
