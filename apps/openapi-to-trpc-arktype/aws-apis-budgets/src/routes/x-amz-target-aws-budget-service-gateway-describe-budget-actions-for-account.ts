import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountIdSchema, DescribeBudgetActionsForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccountRouter = t.router({
  postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetActionsForAccount: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string', AccountId: AccountIdSchema }))
    .output(DescribeBudgetActionsForAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
