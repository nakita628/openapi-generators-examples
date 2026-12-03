import { t, type UnwrapSchema } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosGetcontextModel = {
  getPhotostreamContextByIDQuery: t.Object({
    api_key: t.String(),
    photo_id: t.String({ pattern: '^[0-9]+$' }),
  }),
  getPhotostreamContextByIDResponse200: t.Object({
    count: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
    nextphoto: t.Optional(ContextPhotoSchema),
    prevphoto: t.Optional(ContextPhotoSchema),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrPhotosGetcontextModel = {
  [k in keyof typeof RestMethodFlickrPhotosGetcontextModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosGetcontextModel)[k]
  >
}
