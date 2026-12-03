import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const workspacesRouter = t.router({
  getWorkspaces: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkspacesWorkspaceSlug: t.procedure
    .input(type({ workspace_slug: 'string', 'include_orbit_level_counts?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
