import { Hono } from 'hono'
import { getPlaylistsHandler, getPlaylistsIdHandler } from '../routes'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    getPlaylistsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/playlists/:id',
    getPlaylistsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
