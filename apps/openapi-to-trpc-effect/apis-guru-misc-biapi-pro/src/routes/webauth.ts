import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const webauthRouter = t.router({
  getWebauth: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
