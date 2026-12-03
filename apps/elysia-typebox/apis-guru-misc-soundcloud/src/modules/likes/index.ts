import { Elysia, t } from 'elysia'
import { ErrorSchema, TooManyRequestsSchema } from '../../components/schemas'
import { LikesModel } from './model'

export const likes = new Elysia()
  .model({ Error: ErrorSchema, TooManyRequests: TooManyRequestsSchema })
  .post('/likes/playlists/:playlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LikesModel.postLikesPlaylistsByPlaylist_idParams,
    response: {
      200: t.Void(),
      201: t.Void(),
      400: t.Void(),
      401: t.Void(),
      404: 'Error',
      429: 'TooManyRequests',
    },
    detail: {
      tags: ['likes'],
      summary: 'Likes a playlist.',
      operationId: 'postLikesPlaylistsByPlaylist_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .delete('/likes/playlists/:playlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LikesModel.deleteLikesPlaylistsByPlaylist_idParams,
    response: { 200: t.Void(), 400: t.Void(), 404: 'Error' },
    detail: {
      tags: ['likes'],
      summary: 'Unlikes a playlist.',
      operationId: 'deleteLikesPlaylistsByPlaylist_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .post('/likes/tracks/:track_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LikesModel.postLikesTracksByTrack_idParams,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: 'Error', 429: 'TooManyRequests' },
    detail: {
      tags: ['likes'],
      summary: 'Likes a track.',
      operationId: 'postLikesTracksByTrack_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .delete('/likes/tracks/:track_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LikesModel.deleteLikesTracksByTrack_idParams,
    response: { 200: t.Void(), 400: t.Void(), 404: 'Error' },
    detail: {
      tags: ['likes'],
      summary: 'Unlikes a track.',
      operationId: 'deleteLikesTracksByTrack_id',
      security: [{ AuthHeader: [] }],
    },
  })
