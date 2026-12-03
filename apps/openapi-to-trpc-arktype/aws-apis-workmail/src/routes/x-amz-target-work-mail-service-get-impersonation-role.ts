import { initTRPC, TRPCError } from '@trpc/server'
import {
  GetImpersonationRoleRequestSchema,
  GetImpersonationRoleResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceGetImpersonationRoleRouter = t.router({
  postXAmzTargetWorkMailServiceGetImpersonationRole: t.procedure
    .input(GetImpersonationRoleRequestSchema)
    .output(GetImpersonationRoleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
