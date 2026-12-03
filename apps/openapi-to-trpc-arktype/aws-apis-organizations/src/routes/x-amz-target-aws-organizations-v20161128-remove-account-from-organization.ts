import { initTRPC, TRPCError } from '@trpc/server'
import { RemoveAccountFromOrganizationRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganizationRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128RemoveAccountFromOrganization: t.procedure
    .input(RemoveAccountFromOrganizationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
