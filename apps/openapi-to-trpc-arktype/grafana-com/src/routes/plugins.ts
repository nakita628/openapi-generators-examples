import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FormattedApiPluginSchema } from '../components'

const t = initTRPC.create()

export const pluginsRouter = t.router({
  getPluginsSlug: t.procedure
    .input(type({ slug: 'string', 'version?': 'string' }))
    .output(FormattedApiPluginSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
