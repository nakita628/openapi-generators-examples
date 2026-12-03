import { t, type UnwrapSchema } from 'elysia'
import { PhotoSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosetsGetphotosModel = {
  getAlbumByIDQuery: t.Object({
    api_key: t.String(),
    photoset_id: t.String({ pattern: '^[0-9]+$' }),
  }),
  getAlbumByIDResponse200: t.Object({ photoset: t.Optional(t.Array(PhotoSchema)) }),
} as const

export type RestMethodFlickrPhotosetsGetphotosModel = {
  [k in keyof typeof RestMethodFlickrPhotosetsGetphotosModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosetsGetphotosModel)[k]
  >
}
