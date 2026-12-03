import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealth: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
