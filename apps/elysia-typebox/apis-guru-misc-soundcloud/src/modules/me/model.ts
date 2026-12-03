import { t, type UnwrapSchema } from 'elysia'

export const MeModel = {
  getMeActivitiesQuery: t.Object({
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getMeActivitiesAllOwnQuery: t.Object({
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getMeActivitiesTracksQuery: t.Object({
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getMeConnectionsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getMeConnectionsByConnection_idParams: t.Object({
    connection_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getMeFavoritesIdsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getMeFollowersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getMeFollowersByFollower_idParams: t.Object({
    follower_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getMeFollowingsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getMeFollowingsTracksQuery: t.Object({
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getMeFollowingsByUser_idParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  putMeFollowingsByUser_idParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteMeFollowingsByUser_idParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getMeLikesTracksQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getMePlaylistsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getMePlaylistsByPlaylist_idParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getMeTracksQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getMeTracksByTrack_idParams: t.Object({ track_id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type MeModel = { [k in keyof typeof MeModel]: UnwrapSchema<(typeof MeModel)[k]> }
