import { t, type UnwrapSchema } from 'elysia'

export const VideosModel = {
  createClipFromVodQuery: t.Object({
    editor_id: t.String(),
    broadcaster_id: t.String(),
    vod_id: t.String(),
    vod_offset: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    duration: t.Optional(t.Number({ format: 'float' })),
    title: t.String(),
  }),
  getVideosQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    user_id: t.Optional(t.String()),
    game_id: t.Optional(t.String()),
    language: t.Optional(t.String()),
    period: t.Optional(t.UnionEnum(['all', 'day', 'month', 'week'], { default: undefined })),
    sort: t.Optional(t.UnionEnum(['time', 'trending', 'views'], { default: undefined })),
    type: t.Optional(
      t.UnionEnum(['all', 'archive', 'highlight', 'upload'], { default: undefined }),
    ),
    first: t.Optional(t.String()),
    after: t.Optional(t.String()),
    before: t.Optional(t.String()),
  }),
  deleteVideosQuery: t.Object({ id: t.Array(t.String()) }),
} as const

export type VideosModel = { [k in keyof typeof VideosModel]: UnwrapSchema<(typeof VideosModel)[k]> }
