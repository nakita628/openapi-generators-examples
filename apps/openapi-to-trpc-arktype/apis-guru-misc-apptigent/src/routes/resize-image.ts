import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const ResizeImageRouter = t.router({
  postResizeImage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
