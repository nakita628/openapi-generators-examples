import { t, type UnwrapSchema } from 'elysia'

export const RepostsModel = {
  postRepostsPlaylistsByPlaylist_idParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteRepostsPlaylistsByPlaylist_idParams: t.Object({
    playlist_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  postRepostsTracksByTrack_idParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
  deleteRepostsTracksByTrack_idParams: t.Object({
    track_id: t.Integer({ maximum: 9007199254740991 }),
  }),
} as const

export type RepostsModel = {
  [k in keyof typeof RepostsModel]: UnwrapSchema<(typeof RepostsModel)[k]>
}
