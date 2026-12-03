import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WorkspaceSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspacesWorkspaceId: t.procedure
    .input(type({ workspaceId: 'string' }))
    .output(type({ 'response?': WorkspaceSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkspacesWorkspaceId: t.procedure
    .input(type({ workspaceId: 'string' }))
    .output(type({ 'response?': type({ 'success?': 'boolean' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
