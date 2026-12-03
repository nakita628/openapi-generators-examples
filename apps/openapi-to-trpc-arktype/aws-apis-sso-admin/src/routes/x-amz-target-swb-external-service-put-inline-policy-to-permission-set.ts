import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutInlinePolicyToPermissionSetRequestSchema,
  PutInlinePolicyToPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServicePutInlinePolicyToPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServicePutInlinePolicyToPermissionSet: t.procedure
    .input(PutInlinePolicyToPermissionSetRequestSchema)
    .output(PutInlinePolicyToPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
