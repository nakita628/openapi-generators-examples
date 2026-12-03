import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const healthzRouter = t.router({
  getHealthz: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
