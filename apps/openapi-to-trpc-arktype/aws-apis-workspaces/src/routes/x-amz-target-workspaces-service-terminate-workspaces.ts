import { initTRPC, TRPCError } from '@trpc/server'
import { TerminateWorkspacesRequestSchema, TerminateWorkspacesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceTerminateWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceTerminateWorkspaces: t.procedure
    .input(TerminateWorkspacesRequestSchema)
    .output(TerminateWorkspacesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
