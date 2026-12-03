import { initTRPC, TRPCError } from '@trpc/server'
import {
  AttachManagedPolicyToPermissionSetRequestSchema,
  AttachManagedPolicyToPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceAttachManagedPolicyToPermissionSet: t.procedure
    .input(AttachManagedPolicyToPermissionSetRequestSchema)
    .output(AttachManagedPolicyToPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
