import { Hono } from 'hono'
import {
  getPlaylistsPlaylistIdHandler,
  putPlaylistsPlaylistIdHandler,
  putPlaylistsPlaylistIdFollowersHandler,
  deletePlaylistsPlaylistIdFollowersHandler,
  getPlaylistsPlaylistIdFollowersContainsHandler,
  getPlaylistsPlaylistIdImagesHandler,
  putPlaylistsPlaylistIdImagesHandler,
  getPlaylistsPlaylistIdTracksHandler,
  putPlaylistsPlaylistIdTracksHandler,
  postPlaylistsPlaylistIdTracksHandler,
  deletePlaylistsPlaylistIdTracksHandler,
} from '../routes'

export const playlistsHandler = new Hono()
  .get(
    '/playlists/:playlist_id',
    getPlaylistsPlaylistIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/playlists/:playlist_id',
    putPlaylistsPlaylistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/playlists/:playlist_id/followers',
    putPlaylistsPlaylistIdFollowersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/playlists/:playlist_id/followers',
    deletePlaylistsPlaylistIdFollowersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/playlists/:playlist_id/followers/contains',
    getPlaylistsPlaylistIdFollowersContainsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/playlists/:playlist_id/images',
    getPlaylistsPlaylistIdImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/playlists/:playlist_id/images',
    putPlaylistsPlaylistIdImagesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/playlists/:playlist_id/tracks',
    getPlaylistsPlaylistIdTracksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/playlists/:playlist_id/tracks',
    putPlaylistsPlaylistIdTracksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/playlists/:playlist_id/tracks',
    postPlaylistsPlaylistIdTracksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/playlists/:playlist_id/tracks',
    deletePlaylistsPlaylistIdTracksHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
