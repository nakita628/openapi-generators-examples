import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteImpersonationRoleRequestSchema,
  DeleteImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceDeleteImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceDeleteImpersonationRole: t.procedure
    .input(DeleteImpersonationRoleRequestSchema)
    .output(DeleteImpersonationRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
