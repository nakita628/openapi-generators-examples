import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, InstanceTypeSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceTypesRouter = t.router({
  getActionDescribeInstanceTypes: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'InstanceType?': type(type(InstanceTypeSchema).array()).and(type('0 <= unknown[] <= 100')),
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 100',
        'NextToken?': 'string',
        Action: "'DescribeInstanceTypes'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceTypes: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeInstanceTypes'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
