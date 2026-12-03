import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const encodingRouter = t.router({
  getEncodingUtf8: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
