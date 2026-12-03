import { t, type UnwrapSchema } from 'elysia'
import { PhotoSchema } from '../../components/schemas'

export const RestMethodFlickrPeopleGetphotosModel = {
  getMediaByPersonIDQuery: t.Object({
    api_key: t.String(),
    user_id: t.String(),
    safe_search: t.Optional(t.Number()),
    min_upload_date: t.Optional(t.Number()),
    max_upload_date: t.Optional(t.Number()),
    min_taken_date: t.Optional(t.Number()),
    max_taken_date: t.Optional(t.Number()),
    content_type: t.Optional(t.Number()),
    privacy_filter: t.Optional(t.Number()),
    page: t.Optional(t.Number()),
    per_page: t.Optional(t.Number()),
  }),
  getMediaByPersonIDResponse200: t.Object({
    page: t.Optional(t.Number()),
    pages: t.Optional(t.Number()),
    perpage: t.Optional(t.Number()),
    photos: t.Optional(t.Array(PhotoSchema)),
    total: t.Optional(t.Number()),
  }),
} as const

export type RestMethodFlickrPeopleGetphotosModel = {
  [k in keyof typeof RestMethodFlickrPeopleGetphotosModel]: UnwrapSchema<
    (typeof RestMethodFlickrPeopleGetphotosModel)[k]
  >
}
