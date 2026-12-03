import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribePermissionSetProvisioningStatusRequestSchema,
  DescribePermissionSetProvisioningStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatusRouter = t.router({
  postXAmzTargetSWBExternalServiceDescribePermissionSetProvisioningStatus: t.procedure
    .input(DescribePermissionSetProvisioningStatusRequestSchema)
    .output(DescribePermissionSetProvisioningStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
