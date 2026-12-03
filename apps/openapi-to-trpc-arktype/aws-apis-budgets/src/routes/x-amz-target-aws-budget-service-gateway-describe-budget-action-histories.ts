import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  ActionIdSchema,
  BudgetNameSchema,
  DescribeBudgetActionHistoriesResponseSchema,
  TimePeriodSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistoriesRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionHistories: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
        ActionId: type(ActionIdSchema).and(
          type('unknown').describe(
            ' A system-generated universally unique identifier (UUID) for the action. ',
          ),
        ),
        'TimePeriod?': TimePeriodSchema,
      }),
    )
    .output(DescribeBudgetActionHistoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
