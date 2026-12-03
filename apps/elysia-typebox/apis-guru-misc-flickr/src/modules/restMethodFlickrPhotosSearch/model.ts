import { t, type UnwrapSchema } from 'elysia'
import { PhotoSchema } from '../../components/schemas'

export const RestMethodFlickrPhotosSearchModel = {
  getMediaBySearchQuery: t.Object({
    api_key: t.String(),
    text: t.Optional(t.String()),
    tags: t.Optional(t.String()),
    user_id: t.Optional(t.String()),
    min_upload_date: t.Optional(t.String()),
    max_upload_date: t.Optional(t.String()),
    min_taken_date: t.Optional(t.String()),
    max_taken_date: t.Optional(t.String()),
    license: t.Optional(t.String()),
    sort: t.Optional(t.String()),
    privacy_filter: t.Optional(t.Number()),
    bbox: t.Optional(t.String()),
    accuracy: t.Optional(t.String()),
    safe_search: t.Optional(t.Number()),
    content_type: t.Optional(t.Number()),
    machine_tags: t.Optional(t.String()),
    machine_tag_mode: t.Optional(t.String()),
    group_id: t.Optional(t.String()),
    contacts: t.Optional(t.String()),
    woe_id: t.Optional(t.String()),
    place_id: t.Optional(t.String()),
    media: t.Optional(t.String()),
    has_geo: t.Optional(t.String()),
    geo_context: t.Optional(t.String()),
    lat: t.Optional(t.String()),
    lon: t.Optional(t.String()),
    radius: t.Optional(t.Number()),
    radius_units: t.Optional(t.String()),
    is_commons: t.Optional(t.Boolean()),
    in_gallery: t.Optional(t.Boolean()),
    is_getty: t.Optional(t.Boolean()),
    per_page: t.Optional(t.Number()),
    page: t.Optional(t.Number()),
  }),
  getMediaBySearchResponse200: t.Object({
    page: t.Optional(t.Number()),
    pages: t.Optional(t.Number()),
    perpage: t.Optional(t.Number()),
    photos: t.Optional(t.Array(PhotoSchema)),
    total: t.Optional(t.Number()),
  }),
} as const

export type RestMethodFlickrPhotosSearchModel = {
  [k in keyof typeof RestMethodFlickrPhotosSearchModel]: UnwrapSchema<
    (typeof RestMethodFlickrPhotosSearchModel)[k]
  >
}
