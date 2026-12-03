import { t, type UnwrapSchema } from 'elysia'

export const PlaylistsModel = {
  getPlaylistsQuery: t.Object({
    q: t.String(),
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getPlaylistsByPlaylist_idParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getPlaylistsByPlaylist_idQuery: t.Object({
    secret_token: t.Optional(t.String()),
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
  }),
  putPlaylistsByPlaylist_idParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deletePlaylistsByPlaylist_idParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getPlaylistsByPlaylist_idRepostersParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getPlaylistsByPlaylist_idRepostersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getPlaylistsByPlaylist_idTracksParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getPlaylistsByPlaylist_idTracksQuery: t.Object({
    secret_token: t.Optional(t.String()),
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
} as const

export type PlaylistsModel = {
  [k in keyof typeof PlaylistsModel]: UnwrapSchema<(typeof PlaylistsModel)[k]>
}
