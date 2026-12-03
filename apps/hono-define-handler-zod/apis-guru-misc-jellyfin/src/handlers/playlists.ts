import { Hono } from 'hono'
import {
  postPlaylistsHandler,
  getPlaylistsIdInstantMixHandler,
  getPlaylistsPlaylistIdItemsHandler,
  postPlaylistsPlaylistIdItemsHandler,
  deletePlaylistsPlaylistIdItemsHandler,
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndexHandler,
} from '../routes'

export const playlistsHandler = new Hono()
  .post(
    '/Playlists',
    postPlaylistsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Playlists/:id/InstantMix',
    getPlaylistsIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Playlists/:playlistId/Items',
    getPlaylistsPlaylistIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Playlists/:playlistId/Items',
    postPlaylistsPlaylistIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Playlists/:playlistId/Items',
    deletePlaylistsPlaylistIdItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Playlists/:playlistId/Items/:itemId/Move/:newIndex',
    postPlaylistsPlaylistIdItemsItemIdMoveNewIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
