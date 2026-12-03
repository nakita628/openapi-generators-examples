import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListStreamSessionsResponseSchema } from '../components'

const t = initTRPC.create()

export const ListStreamSessionsRouter = t.router({
  postListStreamSessions: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        channelArn: type('string')
          .and(/^arn:aws:[is]vs:[a-z0-9-]+:[0-9]+:channel\/[a-zA-Z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
          .describe('Channel ARN used to filter the list.'),
      }),
    )
    .output(ListStreamSessionsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
