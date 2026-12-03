import { initTRPC, TRPCError } from '@trpc/server'
import { PingResponseSchema } from '../components'

const t = initTRPC.create()

export const utilRouter = t.router({
  getUtilPing: t.procedure.output(PingResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
