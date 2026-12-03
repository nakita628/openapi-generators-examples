import { initTRPC, TRPCError } from '@trpc/server'
import {
  AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema,
  AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceAttachCustomerManagedPolicyReferenceToPermissionSet: t.procedure
      .input(AttachCustomerManagedPolicyReferenceToPermissionSetRequestSchema)
      .output(AttachCustomerManagedPolicyReferenceToPermissionSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
