import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VpcIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcClassicLinkDnsSupportRouter = t.router({
  getActionDescribeVpcClassicLinkDnsSupport: t.procedure
    .input(
      type({
        'MaxResults?': 'number.integer >= 5 & number.integer <= 255',
        'NextToken?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'VpcIds?': type(type(VpcIdSchema).and('unknown')).array(),
        Action: "'DescribeVpcClassicLinkDnsSupport'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcClassicLinkDnsSupport: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVpcClassicLinkDnsSupport'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
