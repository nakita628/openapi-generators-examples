import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DescribeCompanyNetworkConfigurationResponseSchema } from '../components'

const t = initTRPC.create()

export const describeCompanyNetworkConfigurationRouter = t.router({
  postDescribeCompanyNetworkConfiguration: t.procedure
    .input(
      type({
        FleetArn: type('string')
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the fleet.'),
      }),
    )
    .output(DescribeCompanyNetworkConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
