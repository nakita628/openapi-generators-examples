import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BatchGetChannelResponseSchema, ChannelArnSchema } from '../components'

const t = initTRPC.create()

export const BatchGetChannelRouter = t.router({
  postBatchGetChannel: t.procedure
    .input(
      type({
        arns: type(type(ChannelArnSchema).array())
          .and(type('1 <= unknown[] <= 50'))
          .describe('Array of ARNs, one per channel.'),
      }),
    )
    .output(BatchGetChannelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
