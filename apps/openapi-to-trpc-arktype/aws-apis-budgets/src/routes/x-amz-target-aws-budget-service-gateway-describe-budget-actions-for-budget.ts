import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeBudgetActionsForBudgetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudgetRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForBudget: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
      }),
    )
    .output(DescribeBudgetActionsForBudgetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
