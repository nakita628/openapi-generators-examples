import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListMemberAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListMemberAccountsRouter = t.router({
  postXAmzTargetAWSFMS20180101ListMemberAccounts: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListMemberAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
