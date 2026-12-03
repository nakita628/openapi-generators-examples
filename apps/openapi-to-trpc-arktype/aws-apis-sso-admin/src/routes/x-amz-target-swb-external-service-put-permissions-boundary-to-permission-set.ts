import { initTRPC, TRPCError } from '@trpc/server'
import {
  PutPermissionsBoundaryToPermissionSetRequestSchema,
  PutPermissionsBoundaryToPermissionSetResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSetRouter = t.router({
  postXAmzTargetSWBExternalServicePutPermissionsBoundaryToPermissionSet: t.procedure
    .input(PutPermissionsBoundaryToPermissionSetRequestSchema)
    .output(PutPermissionsBoundaryToPermissionSetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
