import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { XmlStringMaxLen255Schema } from '../components'

const t = initTRPC.create()

export const ActionDescribeNotificationConfigurationsRouter = t.router({
  getActionDescribeNotificationConfigurations: t.procedure
    .input(
      type({
        'AutoScalingGroupNames?': type(XmlStringMaxLen255Schema).array(),
        'NextToken?': 'string',
        'MaxRecords?': 'number.integer',
        Action: "'DescribeNotificationConfigurations'",
        Version: "'2011-01-01'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeNotificationConfigurations: t.procedure
    .input(
      type({
        'MaxRecords?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeNotificationConfigurations'",
        Version: "'2011-01-01'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
