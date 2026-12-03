import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateWorkspaceImagePermissionRequestSchema,
  UpdateWorkspaceImagePermissionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceUpdateWorkspaceImagePermissionRouter = t.router({
  postXAmzTargetWorkspacesServiceUpdateWorkspaceImagePermission: t.procedure
    .input(UpdateWorkspaceImagePermissionRequestSchema)
    .output(UpdateWorkspaceImagePermissionResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
