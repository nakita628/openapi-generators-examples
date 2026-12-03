import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStatsTop: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
