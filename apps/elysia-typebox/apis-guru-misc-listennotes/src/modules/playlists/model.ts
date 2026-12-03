import { t, type UnwrapSchema } from 'elysia'

export const PlaylistsModel = {
  getPlaylistsQuery: t.Object({
    sort: t.Optional(
      t.UnionEnum(['recent_added_first', 'oldest_added_first', 'name_a_to_z', 'name_z_to_a'], {
        examples: ['recent_added_first'],
        default: 'recent_added_first',
      }),
    ),
    page: t.Optional(t.Integer({ maximum: 9007199254740991, examples: [1], default: 1 })),
  }),
  getPlaylistsHeaders: t.Object({ 'x-listenapi-key': t.String() }),
  getPlaylistByIdParams: t.Object({ id: t.String() }),
  getPlaylistByIdQuery: t.Object({
    type: t.Optional(
      t.UnionEnum(['episode_list', 'podcast_list'], {
        examples: ['episode_list'],
        default: 'episode_list',
      }),
    ),
    last_timestamp_ms: t.Optional(
      t.Integer({ maximum: 9007199254740991, examples: [0], default: 0 }),
    ),
    sort: t.Optional(
      t.UnionEnum(
        [
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
        ],
        { examples: ['recent_added_first'], default: 'recent_added_first' },
      ),
    ),
  }),
  getPlaylistByIdHeaders: t.Object({ 'x-listenapi-key': t.String() }),
} as const

export type PlaylistsModel = {
  [k in keyof typeof PlaylistsModel]: UnwrapSchema<(typeof PlaylistsModel)[k]>
}
