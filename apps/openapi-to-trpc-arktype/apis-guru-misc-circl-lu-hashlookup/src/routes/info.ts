import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const infoRouter = t.router({
  getInfo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
