import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeNotificationsForBudgetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeNotificationsForBudget: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AccountId: type(AccountIdSchema).and(
          type('unknown').describe(
            'The <code>accountId</code> that is associated with the budget whose notifications you want descriptions of.',
          ),
        ),
        BudgetName: type(BudgetNameSchema).and(
          type('unknown').describe(
            'The name of the budget whose notifications you want descriptions of.',
          ),
        ),
      }),
    )
    .output(DescribeNotificationsForBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
