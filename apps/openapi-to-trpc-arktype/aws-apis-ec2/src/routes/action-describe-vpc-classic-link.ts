import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VpcIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcClassicLinkRouter = t.router({
  getActionDescribeVpcClassicLink: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'VpcId?': type(type(VpcIdSchema).and('unknown')).array(),
        Action: "'DescribeVpcClassicLink'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcClassicLink: t.procedure
    .input(type({ Action: "'DescribeVpcClassicLink'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
