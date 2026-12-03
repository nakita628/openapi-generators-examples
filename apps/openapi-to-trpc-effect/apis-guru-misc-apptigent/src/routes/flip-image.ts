import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const FlipImageRouter = t.router({
  postFlipImage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
