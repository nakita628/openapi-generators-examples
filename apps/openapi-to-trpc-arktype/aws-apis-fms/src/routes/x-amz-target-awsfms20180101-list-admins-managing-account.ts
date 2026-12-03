import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAdminsManagingAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAdminsManagingAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAdminsManagingAccount: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListAdminsManagingAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
