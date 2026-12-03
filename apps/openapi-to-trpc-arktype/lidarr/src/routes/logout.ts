import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const logoutRouter = t.router({
  getLogout: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
