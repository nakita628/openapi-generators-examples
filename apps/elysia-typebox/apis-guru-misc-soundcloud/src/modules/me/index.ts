import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { MeModel } from './model'

export const me = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/me', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: 'Returns the authenticated user’s information.',
      operationId: 'getMe',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/activities', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeActivitiesQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: "Returns the authenticated user's activities.",
      operationId: 'getMeActivities',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/activities/all/own', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeActivitiesAllOwnQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: "Recent the authenticated user's activities.",
      operationId: 'getMeActivitiesAllOwn',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/activities/tracks', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeActivitiesTracksQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: "Returns the authenticated user's recent track related activities.",
      operationId: 'getMeActivitiesTracks',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/connections', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeConnectionsQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: "Returns a list of the authenticated user's connected social accounts.",
      operationId: 'getMeConnections',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/connections/:connection_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMeConnectionsByConnection_idParams,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['me'],
      summary: "Returns the authenticated user's connected social account.",
      operationId: 'getMeConnectionsByConnection_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/favorites/ids', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeFavoritesIdsQuery,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['me'],
      summary:
        "Returns user’s favorites ids. (use /me/likes/tracks instead to fetch the authenticated user's likes)",
      operationId: 'getMeFavoritesIds',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/followers', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeFollowersQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: 'Returns a list of users who are following the authenticated user.',
      operationId: 'getMeFollowers',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/followers/:follower_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMeFollowersByFollower_idParams,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary:
        'Returns a user who is following the authenticated user. (use /users/{user_id} instead, to fetch the user details)',
      operationId: 'getMeFollowersByFollower_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/followings', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeFollowingsQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: 'Returns a list of users who are followed by the authenticated user.',
      operationId: 'getMeFollowings',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/followings/tracks', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeFollowingsTracksQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: 'Returns a list of recent tracks from users followed by the authenticated user.',
      operationId: 'getMeFollowingsTracks',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/followings/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMeFollowingsByUser_idParams,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['me'],
      summary:
        'Returns a user who is followed by the authenticated user. (use /users/{user_id} instead, to fetch the user details)',
      operationId: 'getMeFollowingsByUser_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .put('/me/followings/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.putMeFollowingsByUser_idParams,
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['me'],
      summary: 'Follows a user.',
      operationId: 'putMeFollowingsByUser_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .delete('/me/followings/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.deleteMeFollowingsByUser_idParams,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error', 422: 'Error' },
    detail: {
      tags: ['me'],
      summary: 'Deletes a user who is followed by the authenticated user.',
      operationId: 'deleteMeFollowingsByUser_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/likes/tracks', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeLikesTracksQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: 'Returns a list of favorited or liked tracks of the authenticated user.',
      operationId: 'getMeLikesTracks',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/playlists', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMePlaylistsQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['me'],
      summary: 'Returns user’s playlists (sets).',
      description: 'Returns playlist info, playlist tracks and tracks owner info.',
      operationId: 'getMePlaylists',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/playlists/:playlist_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMePlaylistsByPlaylist_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['me'],
      summary:
        'Returns playlist. (use /playlists/{playlist_id} instead, to fetch the playlist details)',
      operationId: 'getMePlaylistsByPlaylist_id',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/tracks', ({ query }) => { throw new Error('Not implemented') }, {
    query: MeModel.getMeTracksQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['me'],
      summary: "Returns a list of user's tracks.",
      operationId: 'getMeTracks',
      security: [{ AuthHeader: [] }],
    },
  })
  .get('/me/tracks/:track_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: MeModel.getMeTracksByTrack_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['me'],
      summary:
        'Returns a specified track. (use /tracks/{track_id} instead, to fetch the track details)',
      operationId: 'getMeTracksByTrack_id',
      security: [{ AuthHeader: [] }],
    },
  })
