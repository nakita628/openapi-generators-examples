import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const CropImageRouter = t.router({
  postCropImage: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
