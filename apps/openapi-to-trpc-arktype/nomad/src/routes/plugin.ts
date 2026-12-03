import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CSIPluginSchema } from '../components'

const t = initTRPC.create()

export const pluginRouter = t.router({
  getPluginCsiPluginID: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
        pluginID: 'string',
      }),
    )
    .output(type(CSIPluginSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
