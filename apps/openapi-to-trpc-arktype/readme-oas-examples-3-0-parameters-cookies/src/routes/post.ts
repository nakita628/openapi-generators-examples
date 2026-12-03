import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const postRouter = t.router({
  postPost: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
