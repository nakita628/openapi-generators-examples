import { Hono } from 'hono'
import {
  getPlaylistsHandler,
  postPlaylistsHandler,
  getPlaylistsPlaylistIdHandler,
  putPlaylistsPlaylistIdHandler,
  deletePlaylistsPlaylistIdHandler,
  getPlaylistsPlaylistIdRepostersHandler,
  getPlaylistsPlaylistIdTracksHandler,
} from '../routes'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    getPlaylistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/playlists',
    postPlaylistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/playlists/:playlist_id',
    getPlaylistsPlaylistIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/playlists/:playlist_id',
    putPlaylistsPlaylistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/playlists/:playlist_id',
    deletePlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/playlists/:playlist_id/reposters',
    getPlaylistsPlaylistIdRepostersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/playlists/:playlist_id/tracks',
    getPlaylistsPlaylistIdTracksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
