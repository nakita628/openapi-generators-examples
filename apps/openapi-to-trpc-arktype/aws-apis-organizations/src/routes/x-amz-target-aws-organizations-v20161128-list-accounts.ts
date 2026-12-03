import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAccountsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128ListAccountsRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128ListAccounts: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListAccountsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
