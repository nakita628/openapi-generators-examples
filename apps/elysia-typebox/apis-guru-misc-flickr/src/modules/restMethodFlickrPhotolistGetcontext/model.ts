import { t, type UnwrapSchema } from 'elysia'
import { ContextPhotoSchema, StatSchema } from '../../components/schemas'

export const RestMethodFlickrPhotolistGetcontextModel = {
  getPhotolistContextByIDQuery: t.Object({
    api_key: t.String(),
    photo_id: t.String({ pattern: '^[0-9]+$' }),
    photolist_id: t.String(),
  }),
  getPhotolistContextByIDResponse200: t.Object({
    count: t.Optional(t.Object({ _content: t.Optional(t.String()) })),
    nextphoto: t.Optional(ContextPhotoSchema),
    prevphoto: t.Optional(ContextPhotoSchema),
    stat: t.Optional(StatSchema),
  }),
} as const

export type RestMethodFlickrPhotolistGetcontextModel = {
  [k in keyof typeof RestMethodFlickrPhotolistGetcontextModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotolistGetcontextModel)[k]
  >
}
