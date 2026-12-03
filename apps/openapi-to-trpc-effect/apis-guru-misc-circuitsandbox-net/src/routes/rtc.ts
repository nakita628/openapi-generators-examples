import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const rtcRouter = t.router({
  getRtcSessions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
