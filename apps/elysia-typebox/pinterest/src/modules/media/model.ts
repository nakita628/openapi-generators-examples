import { t, type UnwrapSchema } from 'elysia'
import { MediaSchema } from '../../components/schemas'

export const MediaModel = {
  mediaListQuery: t.Object({
    bookmark: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 250, default: 25 })),
  }),
  mediaListResponse200: t.Object({
    bookmark: t.Optional(t.Union([t.String(), t.Null()])),
    items: t.Array(MediaSchema),
  }),
  mediaGetParams: t.Object({ media_id: t.String({ pattern: '^\\d+$' }) }),
} as const

export type MediaModel = { [k in keyof typeof MediaModel]: UnwrapSchema<(typeof MediaModel)[k]> }
