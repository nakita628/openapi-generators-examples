import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const supportRouter = t.router({
  postSupportEcho: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
