import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ServerConfigSchema } from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure.output(type({ 'data?': ServerConfigSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
