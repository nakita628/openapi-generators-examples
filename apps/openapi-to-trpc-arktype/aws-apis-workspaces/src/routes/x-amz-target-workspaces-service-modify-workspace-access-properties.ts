import { initTRPC, TRPCError } from '@trpc/server'
import {
  ModifyWorkspaceAccessPropertiesRequestSchema,
  ModifyWorkspaceAccessPropertiesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceModifyWorkspaceAccessPropertiesRouter = t.router({
  postXAmzTargetWorkspacesServiceModifyWorkspaceAccessProperties: t.procedure
    .input(ModifyWorkspaceAccessPropertiesRequestSchema)
    .output(ModifyWorkspaceAccessPropertiesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
