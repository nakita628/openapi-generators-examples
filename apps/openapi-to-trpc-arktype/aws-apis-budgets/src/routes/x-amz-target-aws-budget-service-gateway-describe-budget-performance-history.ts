import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountIdSchema,
  BudgetNameSchema,
  DescribeBudgetPerformanceHistoryResponseSchema,
  TimePeriodSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistoryRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetPerformanceHistory: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AccountId: AccountIdSchema,
        BudgetName: BudgetNameSchema,
        'TimePeriod?': type(TimePeriodSchema).and(
          type('unknown').describe(
            'Retrieves how often the budget went into an <code>ALARM</code> state for the specified time period.',
          ),
        ),
      }),
    )
    .output(DescribeBudgetPerformanceHistoryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
