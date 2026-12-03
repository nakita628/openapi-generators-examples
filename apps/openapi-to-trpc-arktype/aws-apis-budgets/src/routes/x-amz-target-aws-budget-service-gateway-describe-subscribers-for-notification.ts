import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeSubscribersForNotificationResponseSchema,
  NotificationSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotificationRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeSubscribersForNotification: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AccountId: type(AccountIdSchema).and(
          type('unknown').describe(
            'The <code>accountId</code> that is associated with the budget whose subscribers you want descriptions of.',
          ),
        ),
        BudgetName: type(BudgetNameSchema).and(
          type('unknown').describe(
            'The name of the budget whose subscribers you want descriptions of.',
          ),
        ),
        Notification: type(NotificationSchema).and(
          type('unknown').describe('The notification whose subscribers you want to list.'),
        ),
      }),
    )
    .output(DescribeSubscribersForNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
