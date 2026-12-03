import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetInlinePolicyForPermissionSetRequestSchema,
  GetInlinePolicyForPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServiceGetInlinePolicyForPermissionSet: t.procedure
    .input(GetInlinePolicyForPermissionSetRequestSchema)
    .output(GetInlinePolicyForPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
