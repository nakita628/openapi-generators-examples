import { t, type UnwrapSchema } from 'elysia'

export const UsersModel = {
  getUsersQuery: t.Object({
    q: t.String(),
    ids: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getUsersByUser_idParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByUser_idCommentsParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByUser_idCommentsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    offset: t.Optional(t.Integer({ maximum: 9007199254740991, default: 0 })),
  }),
  getUsersByUser_idFavoritesParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByUser_idFavoritesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getUsersByUser_idFollowersParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByUser_idFollowersQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getUsersByUser_idFollowingsParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersByUser_idFollowingsQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
  getUsersByUser_idFollowingsByFollowing_idParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
    following_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersByUser_idLikesTracksParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersByUser_idLikesTracksQuery: t.Object({
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getUsersByUser_idPlaylistsParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByUser_idPlaylistsQuery: t.Object({
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getUsersByUser_idTracksParams: t.Object({ user_id: t.Integer({ maximum: 9007199254740991 }) }),
  getUsersByUser_idTracksQuery: t.Object({
    access: t.Optional(
      t.Array(t.UnionEnum(['playable', 'preview', 'blocked'], { default: undefined }), {
        default: 'playable,preview',
      }),
    ),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
    linked_partitioning: t.Optional(t.Boolean()),
  }),
  getUsersByUser_idWebProfilesParams: t.Object({
    user_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  getUsersByUser_idWebProfilesQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 200, default: 50 })),
  }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
