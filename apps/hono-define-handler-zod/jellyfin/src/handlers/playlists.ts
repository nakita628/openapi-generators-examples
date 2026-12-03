import { Hono } from 'hono'
import {
  getPlaylistsItemIdInstantMixHandler,
  postPlaylistsHandler,
  getPlaylistsPlaylistIdHandler,
  postPlaylistsPlaylistIdHandler,
  getPlaylistsPlaylistIdItemsHandler,
  postPlaylistsPlaylistIdItemsHandler,
  deletePlaylistsPlaylistIdItemsHandler,
  postPlaylistsPlaylistIdItemsItemIdMoveNewIndexHandler,
  getPlaylistsPlaylistIdUsersHandler,
  getPlaylistsPlaylistIdUsersUserIdHandler,
  postPlaylistsPlaylistIdUsersUserIdHandler,
  deletePlaylistsPlaylistIdUsersUserIdHandler,
} from '../routes'

export const playlistsHandler = new Hono()
  .get(
    '/Playlists/:itemId/InstantMix',
    getPlaylistsItemIdInstantMixHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Playlists',
    postPlaylistsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Playlists/:playlistId',
    getPlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Playlists/:playlistId',
    postPlaylistsPlaylistIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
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
  .get(
    '/Playlists/:playlistId/Users',
    getPlaylistsPlaylistIdUsersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Playlists/:playlistId/Users/:userId',
    getPlaylistsPlaylistIdUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Playlists/:playlistId/Users/:userId',
    postPlaylistsPlaylistIdUsersUserIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Playlists/:playlistId/Users/:userId',
    deletePlaylistsPlaylistIdUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
