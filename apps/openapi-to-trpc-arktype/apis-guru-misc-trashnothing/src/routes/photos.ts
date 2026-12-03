import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhotoResultSchema } from '../components'

const t = initTRPC.create()

export const photosRouter = t.router({
  postPhotos: t.procedure.output(PhotoResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getPhotosMultiple: t.procedure
    .input(type({ photo_ids: 'string', 'device_pixel_ratio?': 'number' }))
    .output(type(PhotoResultSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePhotosPhotoId: t.procedure.input(type({ photo_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPhotosPhotoIdRotate: t.procedure
    .input(type({ photo_id: 'string', degrees: 'number.integer', 'device_pixel_ratio?': 'number' }))
    .output(PhotoResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
