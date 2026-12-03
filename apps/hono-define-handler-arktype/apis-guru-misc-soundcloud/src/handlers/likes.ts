import { Hono } from 'hono'
import {
  postLikesPlaylistsPlaylistIdHandler,
  deleteLikesPlaylistsPlaylistIdHandler,
  postLikesTracksTrackIdHandler,
  deleteLikesTracksTrackIdHandler,
} from '../routes'

export const likesHandler = new Hono()
  .post(
    '/likes/playlists/:playlist_id',
    postLikesPlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/likes/playlists/:playlist_id',
    deleteLikesPlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/likes/tracks/:track_id',
    postLikesTracksTrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/likes/tracks/:track_id',
    deleteLikesTracksTrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
