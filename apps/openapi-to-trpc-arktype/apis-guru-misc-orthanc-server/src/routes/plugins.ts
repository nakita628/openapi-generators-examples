import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure
    .output(
      type('unknown').describe('JSON array containing the identifiers of the installed plugins'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPluginsExplorerJs: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPluginsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown').describe('JSON object containing information about the plugin'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
