import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { AccountIdSchema, DescribeBudgetNotificationsForAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccountRouter =
  t.router({
    postXAmzTargetAWSBudgetServiceGatewayDescribeBudgetNotificationsForAccount: t.procedure
      .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string', AccountId: AccountIdSchema }))
      .output(DescribeBudgetNotificationsForAccountResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
