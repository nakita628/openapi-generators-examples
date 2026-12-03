import { initTRPC, TRPCError } from '@trpc/server'
import { ApiHealthStatusSchema } from '../components'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.output(ApiHealthStatusSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
