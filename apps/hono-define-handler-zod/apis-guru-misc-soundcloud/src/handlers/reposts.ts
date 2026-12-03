import { Hono } from 'hono'
import {
  postRepostsPlaylistsPlaylistIdHandler,
  deleteRepostsPlaylistsPlaylistIdHandler,
  postRepostsTracksTrackIdHandler,
  deleteRepostsTracksTrackIdHandler,
} from '../routes'

export const repostsHandler = new Hono()
  .post(
    '/reposts/playlists/:playlist_id',
    postRepostsPlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reposts/playlists/:playlist_id',
    deleteRepostsPlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reposts/tracks/:track_id',
    postRepostsTracksTrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reposts/tracks/:track_id',
    deleteRepostsTracksTrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
