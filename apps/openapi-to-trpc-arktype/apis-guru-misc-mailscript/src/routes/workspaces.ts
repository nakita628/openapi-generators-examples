import { initTRPC, TRPCError } from '@trpc/server'
import { AddWorkspaceRequestSchema, GetAllWorkspacesResponseSchema } from '../components'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure.output(GetAllWorkspacesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkspaces: t.procedure.input(AddWorkspaceRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
