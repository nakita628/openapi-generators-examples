import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountIdSchema, DescribeBudgetsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetsRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgets: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AccountId: type(AccountIdSchema).and(
          type('unknown').describe(
            'The <code>accountId</code> that is associated with the budgets that you want descriptions of.',
          ),
        ),
      }),
    )
    .output(DescribeBudgetsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
