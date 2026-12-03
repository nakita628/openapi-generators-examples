import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { RepostsModel } from './model'

export const reposts = new Elysia()
  .model({ Error: ErrorSchema })
  .post('/reposts/playlists/:playlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepostsModel.postRepostsPlaylistsByPlaylist_idParams,
    response: { 201: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['reposts'],
      summary: 'Reposts a playlist as the authenticated user',
      operationId: 'postRepostsPlaylistsByPlaylist_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .delete('/reposts/playlists/:playlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepostsModel.deleteRepostsPlaylistsByPlaylist_idParams,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['reposts'],
      summary: 'Removes a repost on a playlist as the authenticated user',
      operationId: 'deleteRepostsPlaylistsByPlaylist_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .post('/reposts/tracks/:track_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepostsModel.postRepostsTracksByTrack_idParams,
    response: { 201: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['reposts'],
      summary: 'Reposts a track as the authenticated user',
      operationId: 'postRepostsTracksByTrack_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .delete('/reposts/tracks/:track_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RepostsModel.deleteRepostsTracksByTrack_idParams,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['reposts'],
      summary: 'Removes a repost on a track as the authenticated user',
      operationId: 'deleteRepostsTracksByTrack_id',
      security: [{ AuthHeader: [] }],
    },
  })
