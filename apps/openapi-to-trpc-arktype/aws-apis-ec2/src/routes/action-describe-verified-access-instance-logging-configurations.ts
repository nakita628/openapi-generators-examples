import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema, VerifiedAccessInstanceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVerifiedAccessInstanceLoggingConfigurationsRouter = t.router({
  getActionDescribeVerifiedAccessInstanceLoggingConfigurations: t.procedure
    .input(
      type({
        'VerifiedAccessInstanceId?': type(
          type(VerifiedAccessInstanceIdSchema).and('unknown'),
        ).array(),
        'MaxResults?': 'number.integer >= 1 & number.integer <= 10',
        'NextToken?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'DryRun?': 'boolean',
        Action: "'DescribeVerifiedAccessInstanceLoggingConfigurations'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVerifiedAccessInstanceLoggingConfigurations: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVerifiedAccessInstanceLoggingConfigurations'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
