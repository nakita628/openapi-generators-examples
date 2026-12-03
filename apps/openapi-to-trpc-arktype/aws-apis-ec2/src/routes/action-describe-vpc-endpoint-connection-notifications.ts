import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionDescribeVpcEndpointConnectionNotificationsRouter = t.router({
  getActionDescribeVpcEndpointConnectionNotifications: t.procedure
    .input(
      type({
        'DryRun?': 'boolean',
        'ConnectionNotificationId?': 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        'MaxResults?': 'number.integer',
        'NextToken?': 'string',
        Action: "'DescribeVpcEndpointConnectionNotifications'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeVpcEndpointConnectionNotifications: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        Action: "'DescribeVpcEndpointConnectionNotifications'",
        Version: "'2016-11-15'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
