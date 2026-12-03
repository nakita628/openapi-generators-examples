import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateStandbyWorkspacesRequestSchema,
  CreateStandbyWorkspacesResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkspacesServiceCreateStandbyWorkspacesRouter = t.router({
  postXAmzTargetWorkspacesServiceCreateStandbyWorkspaces: t.procedure
    .input(CreateStandbyWorkspacesRequestSchema)
    .output(CreateStandbyWorkspacesResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
