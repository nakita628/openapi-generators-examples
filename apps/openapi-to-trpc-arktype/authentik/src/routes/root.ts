import { initTRPC, TRPCError } from '@trpc/server'
import { ConfigSchema } from '../components'

const t = initTRPC.create()

export const rootRouter = t.router({
  getRootConfig: t.procedure.output(ConfigSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
