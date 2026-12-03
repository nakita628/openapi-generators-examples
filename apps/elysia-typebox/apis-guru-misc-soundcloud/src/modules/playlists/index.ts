import { Elysia, t } from 'elysia'
import { CreateUpdatePlaylistRequestSchema, ErrorSchema } from '../../components/schemas'
import { PlaylistsModel } from './model'

export const playlists = new Elysia()
  .model({ CreateUpdatePlaylistRequest: CreateUpdatePlaylistRequestSchema, Error: ErrorSchema })
  .get('/playlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlaylistsModel.getPlaylistsQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['search'],
      summary: 'Performs a playlist search based on a query',
      operationId: 'getPlaylists',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .post('/playlists', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateUpdatePlaylistRequest',
    response: { 201: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['playlists'],
      summary: 'Creates a playlist.',
      operationId: 'postPlaylists',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/playlists/:playlist_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.getPlaylistsByPlaylist_idParams,
    query: PlaylistsModel.getPlaylistsByPlaylist_idQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['playlists'],
      summary: 'Returns a playlist.',
      operationId: 'getPlaylistsByPlaylist_id',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .put('/playlists/:playlist_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.putPlaylistsByPlaylist_idParams,
    body: 'CreateUpdatePlaylistRequest',
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['playlists'],
      summary: 'Updates a playlist.',
      operationId: 'putPlaylistsByPlaylist_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .delete('/playlists/:playlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.deletePlaylistsByPlaylist_idParams,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: ['playlists'],
      summary: 'Deletes a playlist.',
      operationId: 'deletePlaylistsByPlaylist_id',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/playlists/:playlist_id/reposters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.getPlaylistsByPlaylist_idRepostersParams,
    query: PlaylistsModel.getPlaylistsByPlaylist_idRepostersQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['playlists'],
      summary: "Returns a collection of playlist's reposters.",
      operationId: 'getPlaylistsByPlaylist_idReposters',
      security: [{ ClientId: [] }],
    },
  })
  .get('/playlists/:playlist_id/tracks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.getPlaylistsByPlaylist_idTracksParams,
    query: PlaylistsModel.getPlaylistsByPlaylist_idTracksQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['playlists'],
      summary: 'Returns tracks under a playlist.',
      operationId: 'getPlaylistsByPlaylist_idTracks',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
