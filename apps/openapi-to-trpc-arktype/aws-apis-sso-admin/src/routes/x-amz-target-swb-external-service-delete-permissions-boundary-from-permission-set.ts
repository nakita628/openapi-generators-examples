import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeletePermissionsBoundaryFromPermissionSetRequestSchema,
  DeletePermissionsBoundaryFromPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSetRouter =
  t.router({
    postXAmzTargetSWBExternalServiceDeletePermissionsBoundaryFromPermissionSet: t.procedure
      .input(DeletePermissionsBoundaryFromPermissionSetRequestSchema)
      .output(DeletePermissionsBoundaryFromPermissionSetResponseSchema)
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
