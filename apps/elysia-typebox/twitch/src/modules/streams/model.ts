import { t, type UnwrapSchema } from 'elysia'

export const StreamsModel = {
  getStreamKeyQuery: t.Object({ broadcaster_id: t.String() }),
  getStreamsQuery: t.Object({
    user_id: t.Optional(t.Array(t.String())),
    user_login: t.Optional(t.Array(t.String())),
    game_id: t.Optional(t.Array(t.String())),
    type: t.Optional(t.UnionEnum(['all', 'live'], { default: undefined })),
    language: t.Optional(t.Array(t.String())),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
  getFollowedStreamsQuery: t.Object({
    user_id: t.String(),
    first: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    after: t.Optional(t.String()),
  }),
  getStreamMarkersQuery: t.Object({
    user_id: t.Optional(t.String()),
    video_id: t.Optional(t.String()),
    first: t.Optional(t.String()),
    before: t.Optional(t.String()),
    after: t.Optional(t.String()),
  }),
  getStreamTagsQuery: t.Object({ broadcaster_id: t.String() }),
} as const

export type StreamsModel = {
  [k in keyof typeof StreamsModel]: UnwrapSchema<(typeof StreamsModel)[k]>
}
