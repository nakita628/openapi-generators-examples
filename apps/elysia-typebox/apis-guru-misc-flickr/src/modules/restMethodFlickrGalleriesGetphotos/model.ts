import { t, type UnwrapSchema } from 'elysia'
import { PhotoSchema } from '../../components/schemas'

export const RestMethodFlickrGalleriesGetphotosModel = {
  getGalleryPhotosByIDQuery: t.Object({ api_key: t.String(), gallery_id: t.String() }),
  getGalleryPhotosByIDResponse200: t.Object({ photos: t.Optional(t.Array(PhotoSchema)) }),
} as const

export type RestMethodFlickrGalleriesGetphotosModel = {
  [k in keyof typeof RestMethodFlickrGalleriesGetphotosModel]: UnwrapSchema<
    (typeof RestMethodFlickrGalleriesGetphotosModel)[k]
  >
}
