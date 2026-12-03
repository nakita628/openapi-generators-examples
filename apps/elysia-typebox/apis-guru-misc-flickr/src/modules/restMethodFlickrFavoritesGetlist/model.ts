import { t, type UnwrapSchema } from 'elysia'
import { PhotoSchema } from '../../components/schemas'

export const RestMethodFlickrFavoritesGetlistModel = {
  getFavoritesByPersonIDQuery: t.Object({
    api_key: t.String(),
    user_id: t.String(),
    min_fave_date: t.Optional(t.Number()),
    max_fave_date: t.Optional(t.Number()),
    page: t.Optional(t.Number()),
    per_page: t.Optional(t.Number()),
  }),
  getFavoritesByPersonIDResponse200: t.Object({
    page: t.Optional(t.Number()),
    pages: t.Optional(t.Number()),
    perpage: t.Optional(t.Number()),
    photos: t.Optional(t.Array(PhotoSchema)),
    total: t.Optional(t.Number()),
  }),
} as const

export type RestMethodFlickrFavoritesGetlistModel = {
  [k in keyof typeof RestMethodFlickrFavoritesGetlistModel]: UnwrapSchema<
    (typeof RestMethodFlickrFavoritesGetlistModel)[k]
  >
}
