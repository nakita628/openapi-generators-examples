import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const checkWaitlistStatusRouter = t.router({
  postCheckWaitlistStatus: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
