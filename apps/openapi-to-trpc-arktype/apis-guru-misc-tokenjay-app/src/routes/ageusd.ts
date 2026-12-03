import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const ageusdRouter = t.router({
  getAgeusdInfo: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
