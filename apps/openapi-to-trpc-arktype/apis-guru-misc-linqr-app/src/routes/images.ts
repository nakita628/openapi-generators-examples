import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ImageMetadataSchema } from '../components'

const t = initTRPC.create()

export const imagesRouter = t.router({
  getImages: t.procedure.output(type(ImageMetadataSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postImages: t.procedure.output(ImageMetadataSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getImagesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ImageMetadataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteImagesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
