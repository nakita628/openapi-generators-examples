import { Elysia } from 'elysia'
import {
  BaseIndexResponseSchema,
  ErrorSchema,
  LinkSchema,
  PaginationSchema,
  PlaylistSchema,
} from '../../components/schemas'
import { PlaylistsModel } from './model'

export const playlists = new Elysia()
  .model({
    BaseIndexResponse: BaseIndexResponseSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Pagination: PaginationSchema,
    Playlist: PlaylistSchema,
  })
  .get('/playlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlaylistsModel.getPlaylistsQuery,
    response: { 200: PlaylistsModel.getPlaylistsResponse200 },
    detail: {
      tags: ['Playlist'],
      summary: 'Returns playlists optionally filtered by {start} and/or {end} datetimes',
      description:
        'Get Playlists optionally filtered by a datetime range.\nOnly past Playlists will be returned (with allowed tolerance equals 1 hour in future).\n\nOrdered chronologically from newest to oldest.\n',
      operationId: 'getPlaylists',
    },
  })
  .get('/playlists/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlaylistsModel.getPlaylistsByIdParams,
    query: PlaylistsModel.getPlaylistsByIdQuery,
    response: { 200: 'Playlist', 404: 'Error' },
    detail: {
      tags: ['Playlist'],
      summary: 'Get a Playlist by id',
      description:
        'The response object represents the playlist specified by {id}.\n\nStatus 404 is returned if a playlist with {id} does not exist or if it does but starts in the future (with allowed tolerance equals 1 hour in future).\n',
      operationId: 'getPlaylistsById',
    },
  })
