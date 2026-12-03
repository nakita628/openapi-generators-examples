import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { StopStreamResponseSchema } from '../components'

const t = initTRPC.create()

export const StopStreamRouter = t.router({
  postStopStream: t.procedure
    .input(
      type({
        channelArn: type('string')
          .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('ARN of the channel for which the stream is to be stopped.'),
      }),
    )
    .output(StopStreamResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
