import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const logoutRouter = t.router({
  postLogout: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
