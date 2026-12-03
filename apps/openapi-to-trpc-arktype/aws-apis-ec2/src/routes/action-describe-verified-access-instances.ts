import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessInstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessInstancesRouter = t.router({
  getActionDescribeVerifiedAccessInstances: t.procedure
    .input(
      type({
        'VerifiedAccessInstanceId?': type(
          type(VerifiedAccessInstanceIdSchema).and('unknown'),
        ).array(),
        'MaxResults?': 'number.integer >= 5 & number.integer <= 200',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeVerifiedAccessInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessInstances: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVerifiedAccessInstances'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
