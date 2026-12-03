import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeIdentityProviderConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeIdentityProviderConfigurationRouter = t.router({
  postDescribeIdentityProviderConfiguration: t.procedure
    .input(
      type({
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
      }),
    )
    .output(DescribeIdentityProviderConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
