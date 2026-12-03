import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { PhotoSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosetsGetPhotosRouter = t.router({
  getRestMethodFlickrPhotosetsGetPhotos: t.procedure
    .input(type({ api_key: 'string', photoset_id: type('string').and(/^[0-9]+$/) }))
    .output(type({ 'photoset?': type(PhotoSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
