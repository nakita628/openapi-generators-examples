import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListWebsiteAuthorizationProvidersResponseSchema } from '../components'

const t = initTRPC.create()

export const listWebsiteAuthorizationProvidersRouter = t.router({
  postListWebsiteAuthorizationProviders: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
      }),
    )
    .output(ListWebsiteAuthorizationProvidersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
