import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const RotateImageRouter = t.router({
  postRotateImage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
