import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PluginCollectionSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPlugins: t.procedure
    .input(type({ 'limit?': 'number.integer', 'offset?': 'number.integer >= 0' }))
    .output(PluginCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
