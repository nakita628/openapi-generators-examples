import { initTRPC, TRPCError } from '@trpc/server'
import {
  RegisterOrganizationDelegatedAdminRequestSchema,
  RegisterOrganizationDelegatedAdminResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RegisterOrganizationDelegatedAdminRouter =
  t.router({
    postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101RegisterOrganizationDelegatedAdmin:
      t.procedure
        .input(RegisterOrganizationDelegatedAdminRequestSchema)
        .output(RegisterOrganizationDelegatedAdminResponseSchema)
        .mutation(() => {
          throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
        }),
  })
