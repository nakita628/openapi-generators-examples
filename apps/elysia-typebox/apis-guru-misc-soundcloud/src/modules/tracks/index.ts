import { Elysia, t } from 'elysia'
import {
  ErrorSchema,
  TooManyRequestsSchema,
  TrackMetadataRequestSchema,
} from '../../components/schemas'
import { TracksModel } from './model'

export const tracks = new Elysia()
  .model({
    Error: ErrorSchema,
    TooManyRequests: TooManyRequestsSchema,
    TrackMetadataRequest: TrackMetadataRequestSchema,
  })
  .get('/tracks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TracksModel.getTracksQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 500: t.Void() },
    detail: {
      tags: ['search'],
      summary: 'Performs a track search based on a query',
      operationId: 'getTracks',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .post('/tracks', ({ body }) => { throw new Error('Not implemented') }, {
    body: TracksModel.postTracksBody,
    response: { 201: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['tracks'],
      summary: 'Uploads a new track.',
      operationId: 'postTracks',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/tracks/:track_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TracksModel.getTracksByTrack_idParams,
    query: TracksModel.getTracksByTrack_idQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['tracks'],
      summary: 'Returns a track.',
      operationId: 'getTracksByTrack_id',
      security: [{ ClientId: [] }],
    },
  })
  .put('/tracks/:track_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TracksModel.putTracksByTrack_idParams,
    body: 'TrackMetadataRequest',
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['tracks'],
      summary: "Updates a track's information.",
      operationId: 'putTracksByTrack_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .delete('/tracks/:track_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TracksModel.deleteTracksByTrack_idParams,
    response: { 200: t.Void(), 404: 'Error' },
    detail: {
      tags: ['tracks'],
      summary: 'Deletes a track.',
      operationId: 'deleteTracksByTrack_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/tracks/:track_id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TracksModel.getTracksByTrack_idCommentsParams,
    query: TracksModel.getTracksByTrack_idCommentsQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['tracks'],
      summary: 'Returns the comments posted on the track(track_id).',
      operationId: 'getTracksByTrack_idComments',
      security: [{ ClientId: [] }],
    },
  })
  .post('/tracks/:track_id/comments', ({ params }) => { throw new Error('Not implemented') }, {
    params: TracksModel.postTracksByTrack_idCommentsParams,
    response: { 201: t.Void(), 422: 'Error', 429: 'TooManyRequests' },
    detail: {
      tags: ['tracks'],
      summary: 'Returns the newly created comment on success',
      operationId: 'postTracksByTrack_idComments',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/tracks/:track_id/favoriters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TracksModel.getTracksByTrack_idFavoritersParams,
    query: TracksModel.getTracksByTrack_idFavoritersQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['tracks'],
      summary: 'Returns a list of users who have favorited or liked the track.',
      operationId: 'getTracksByTrack_idFavoriters',
      security: [{ ClientId: [] }],
    },
  })
  .get('/tracks/:track_id/related', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TracksModel.getTracksByTrack_idRelatedParams,
    query: TracksModel.getTracksByTrack_idRelatedQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['tracks'],
      summary: 'Returns all related tracks of track on SoundCloud.',
      operationId: 'getTracksByTrack_idRelated',
      security: [{ ClientId: [] }],
    },
  })
  .get('/tracks/:track_id/reposters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TracksModel.getTracksByTrack_idRepostersParams,
    query: TracksModel.getTracksByTrack_idRepostersQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['tracks'],
      summary: "Returns a collection of track's reposters.",
      operationId: 'getTracksByTrack_idReposters',
      security: [{ ClientId: [] }],
    },
  })
  .get('/tracks/:track_id/streams', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TracksModel.getTracksByTrack_idStreamsParams,
    query: TracksModel.getTracksByTrack_idStreamsQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['tracks'],
      summary: "Returns a track's streamable URLs",
      operationId: 'getTracksByTrack_idStreams',
      security: [{ ClientId: [] }],
    },
  })
