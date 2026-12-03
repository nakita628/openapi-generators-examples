import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const statusRouter = t.router({
  getStatus302: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getStatus204: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
