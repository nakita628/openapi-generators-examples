import { t, type UnwrapSchema } from 'elysia'

export const ClipsModel = {
  getClipsQuery: t.Object({
    broadcaster_id: t.Optional(t.String()),
    game_id: t.Optional(t.String()),
    id: t.Optional(t.Array(t.String())),
    started_at: t.Optional(t.Date()),
    ended_at: t.Optional(t.Date()),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
    is_featured: t.Optional(t.Boolean()),
  }),
  createClipQuery: t.Object({
    broadcaster_id: t.String(),
    title: t.Optional(t.String()),
    duration: t.Optional(t.Number({ format: 'float' })),
  }),
  getClipsDownloadQuery: t.Object({
    editor_id: t.String(),
    broadcaster_id: t.String(),
    clip_id: t.Array(t.String()),
  }),
} as const

export type ClipsModel = { [k in keyof typeof ClipsModel]: UnwrapSchema<(typeof ClipsModel)[k]> }
