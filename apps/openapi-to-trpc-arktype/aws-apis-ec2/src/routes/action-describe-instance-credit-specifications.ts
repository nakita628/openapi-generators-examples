import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, InstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeInstanceCreditSpecificationsRouter = t.router({
  getActionDescribeInstanceCreditSpecifications: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'InstanceId?': type(type(InstanceIdSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 1000',
        'NextToken?': 'string',
        Action: "'DescribeInstanceCreditSpecifications'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeInstanceCreditSpecifications: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeInstanceCreditSpecifications'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
