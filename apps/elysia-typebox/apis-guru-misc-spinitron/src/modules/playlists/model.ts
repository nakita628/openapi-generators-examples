import { t, type UnwrapSchema } from 'elysia'
import { BaseIndexResponseSchema, PlaylistSchema } from '../../components/schemas'

export const PlaylistsModel = {
  getPlaylistsQuery: t.Object({
    start: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    show_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    persona_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    count: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991, default: 20 })),
    page: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    fields: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.Array(t.String())),
  }),
  getPlaylistsResponse200: t.Intersect([
    BaseIndexResponseSchema,
    t.Object({ items: t.Optional(t.Array(PlaylistSchema)) }),
  ]),
  getPlaylistsByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  getPlaylistsByIdQuery: t.Object({
    fields: t.Optional(t.Array(t.String())),
    expand: t.Optional(t.Array(t.String())),
  }),
} as const

export type PlaylistsModel = {
  [k in keyof typeof PlaylistsModel]: UnwrapSchema<(typeof PlaylistsModel)[k]>
}
