import { initTRPC, TRPCError } from '@trpc/server'
import { DisableAWSServiceAccessRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccessRouter = t.router({
  postXAmzTargetAWSOrganizationsV20161128DisableAWSServiceAccess: t.procedure
    .input(DisableAWSServiceAccessRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
