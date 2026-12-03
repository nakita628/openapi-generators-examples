import { initTRPC, TRPCError } from '@trpc/server'
import {
  DeleteWorkspaceBundleRequestSchema,
  DeleteWorkspaceBundleResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceDeleteWorkspaceBundleRouter = t.router({
  postXAmzTargetWorkspacesServiceDeleteWorkspaceBundle: t.procedure
    .input(DeleteWorkspaceBundleRequestSchema)
    .output(DeleteWorkspaceBundleResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
