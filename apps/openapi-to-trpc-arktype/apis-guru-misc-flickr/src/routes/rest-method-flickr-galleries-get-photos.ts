import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrGalleriesGetPhotosRouter = t.router({
  getRestMethodFlickrGalleriesGetPhotos: t.procedure
    .input(type({ api_key: 'string', gallery_id: 'string' }))
    .output(type({ 'photos?': type(PhotoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
