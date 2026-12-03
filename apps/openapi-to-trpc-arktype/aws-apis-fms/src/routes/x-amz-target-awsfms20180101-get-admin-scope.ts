import { initTRPC, TRPCError } from '@trpc/server'
import { GetAdminScopeRequestSchema, GetAdminScopeResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101GetAdminScopeRouter = t.router({
  postXAmzTargetAWSFMS20180101GetAdminScope: t.procedure
    .input(GetAdminScopeRequestSchema)
    .output(GetAdminScopeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
