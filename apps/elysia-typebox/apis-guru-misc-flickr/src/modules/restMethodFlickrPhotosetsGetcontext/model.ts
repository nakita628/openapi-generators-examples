import { t, type UnwrapSchema } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosetsGetcontextModel = {
  getAlbumContextByIDQuery: t.Object({
    api_key: t.String(),
    photo_id: t.String({ pattern: '^[0-9]+$' }),
    photoset_id: t.Optional(t.String({ pattern: '^[0-9]+$' })),
  }),
  getAlbumContextByIDResponse200: t.Object({
    count: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
    nextphoto: t.Optional(ContextPhotoSchema),
    prevphoto: t.Optional(ContextPhotoSchema),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrPhotosetsGetcontextModel = {
  [k in keyof typeof RestMethodFlickrPhotosetsGetcontextModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosetsGetcontextModel)[k]
  >
}
