import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ListAdminAccountsForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization: t.procedure
    .input(type({ 'MaxResults?': 'string', 'NextToken?': 'string' }))
    .output(ListAdminAccountsForOrganizationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
