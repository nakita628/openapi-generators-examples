import { t, type UnwrapSchema } from 'elysia'
import { AlbumSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosetsGetlistModel = {
  getAlbumsByPersonIDQuery: t.Object({
    api_key: t.String(),
    user_id: t.String(),
    page: t.Optional(t.Number()),
    per_page: t.Optional(t.Number()),
  }),
  getAlbumsByPersonIDResponse200: t.Object({
    page: t.Optional(t.Number()),
    pages: t.Optional(t.Number()),
    perpage: t.Optional(t.Number()),
    photosets: t.Optional(t.Array(AlbumSchema)),
    total: t.Optional(t.Number()),
  }),
} as const

export type RestMethodFlickrPhotosetsGetlistModel = {
  [k in keyof typeof RestMethodFlickrPhotosetsGetlistModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosetsGetlistModel)[k]
  >
}
