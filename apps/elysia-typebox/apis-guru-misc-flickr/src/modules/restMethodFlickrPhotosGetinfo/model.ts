import { t, type UnwrapSchema } from 'elysia'
import { PhotoSchema, StatSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosGetinfoModel = {
  getPhotoByIDQuery: t.Object({ api_key: t.String(), photo_id: t.String({ pattern: '^[0-9]+$' }) }),
  getPhotoByIDResponse200: t.Object({
    photo: t.Optional(PhotoSchema),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrPhotosGetinfoModel = {
  [k in keyof typeof RestMethodFlickrPhotosGetinfoModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosGetinfoModel)[k]
  >
}
