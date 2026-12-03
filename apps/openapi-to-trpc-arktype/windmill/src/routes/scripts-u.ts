import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const scriptsURouter = t.router({
  getScriptsUTokenedRawWorkspaceTokenPath: t.procedure
    .input(type({ workspace: 'string', token: 'string', path: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
