import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VpcIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcsRouter = t.router({
  getActionDescribeVpcs: t.procedure
    .input(
      type({
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'VpcId?': type(type(VpcIdSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        'NextToken?': 'string',
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        Action: "'DescribeVpcs'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVpcs'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
