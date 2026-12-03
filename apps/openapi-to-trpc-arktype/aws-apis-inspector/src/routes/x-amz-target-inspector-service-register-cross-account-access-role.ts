import { initTRPC, TRPCError } from '@trpc/server'
import { RegisterCrossAccountAccessRoleRequestSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceRegisterCrossAccountAccessRoleRouter = t.router({
  postXAmzTargetInspectorServiceRegisterCrossAccountAccessRole: t.procedure
    .input(RegisterCrossAccountAccessRoleRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
