import { initTRPC, TRPCError } from '@trpc/server'
import { MigrateWorkspaceRequestSchema, MigrateWorkspaceResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceMigrateWorkspaceRouter = t.router({
  postXAmzTargetWorkspacesServiceMigrateWorkspace: t.procedure
    .input(MigrateWorkspaceRequestSchema)
    .output(MigrateWorkspaceResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
