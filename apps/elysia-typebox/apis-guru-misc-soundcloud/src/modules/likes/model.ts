import { t, type UnwrapSchema } from 'elysia'

export const LikesModel = {
  postLikesPlaylistsByPlaylist_idParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteLikesPlaylistsByPlaylist_idParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postLikesTracksByTrack_idParams: t.Object({ track_id: t.Integer({ maximum: 9007199254740991 }) }),
  deleteLikesTracksByTrack_idParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type LikesModel = { [k in keyof typeof LikesModel]: UnwrapSchema<(typeof LikesModel)[k]> }
