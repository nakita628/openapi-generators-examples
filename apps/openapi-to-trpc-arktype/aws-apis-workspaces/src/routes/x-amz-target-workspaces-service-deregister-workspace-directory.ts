import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeregisterWorkspaceDirectoryRequestSchema,
  DeregisterWorkspaceDirectoryResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeregisterWorkspaceDirectoryRouter = t.router({
  postXAmzTargetWorkspacesServiceDeregisterWorkspaceDirectory: t.procedure
    .input(DeregisterWorkspaceDirectoryRequestSchema)
    .output(DeregisterWorkspaceDirectoryResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
