import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListMemberAccountsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceListMemberAccountsRouter = t.router({
  postXAmzTargetMacieServiceListMemberAccounts: t.procedure
    .input(type({ 'maxResults?': 'string', 'nextToken?': 'string' }))
    .output(ListMemberAccountsResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
