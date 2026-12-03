import { initTRPC, TRPCError } from '@trpc/server'
import { ModifyWorkspaceStateRequestSchema, ModifyWorkspaceStateResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyWorkspaceStateRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyWorkspaceState: t.procedure
    .input(ModifyWorkspaceStateRequestSchema)
    .output(ModifyWorkspaceStateResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
