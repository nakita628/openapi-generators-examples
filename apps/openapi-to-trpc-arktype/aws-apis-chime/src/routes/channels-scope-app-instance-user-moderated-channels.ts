import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListChannelsModeratedByAppInstanceUserResponseSchema } from '../components'

const t = initTRPC.create()

export const channelsScopeAppInstanceUserModeratedChannelsRouter = t.router({
  getChannelsScopeAppInstanceUserModeratedChannels: t.procedure
    .input(
      type({
        'app-instance-user-arn?': type('string')
          .and(
            /arn:[a-z0-9-\.]{1,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[a-z0-9-\.]{0,63}:[^\/].{0,1023}/,
          )
          .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
          .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters')),
        'max-results?': 'number.integer >= 1 & number.integer <= 50',
        'next-token?': type('string')
          .and(/.*/)
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
        scope: "'app-instance-user-moderated-channels'",
      }),
    )
    .output(ListChannelsModeratedByAppInstanceUserResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
