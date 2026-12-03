import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TelegrafPluginsSchema } from '../components'

const t = initTRPC.create()

export const telegrafRouter = t.router({
  getTelegrafPlugins: t.procedure
    .input(type({ 'type?': 'string' }))
    .output(TelegrafPluginsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
