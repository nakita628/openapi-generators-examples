import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/users', ({ query }) => { throw new Error('Not implemented') }, {
    query: UsersModel.getUsersQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void() },
    detail: {
      tags: ['search'],
      summary: 'Performs a user search based on a query',
      operationId: 'getUsers',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idParams,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['users'],
      summary: 'Returns a user.',
      operationId: 'getUsersByUser_id',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/comments', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idCommentsParams,
    query: UsersModel.getUsersByUser_idCommentsQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['users'],
      summary: "Returns a list of user's comments.",
      operationId: 'getUsersByUser_idComments',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/favorites', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idFavoritesParams,
    query: UsersModel.getUsersByUser_idFavoritesQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['users'],
      summary:
        "Returns a list of user's favorited or liked tracks. (use /users/:userId/likes/tracks instead, to fetch a user's likes)",
      operationId: 'getUsersByUser_idFavorites',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/followers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idFollowersParams,
    query: UsersModel.getUsersByUser_idFollowersQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Returns a list of user’s followers.',
      description: 'Returns a list of users that follows (user_id).',
      operationId: 'getUsersByUser_idFollowers',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/followings', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idFollowingsParams,
    query: UsersModel.getUsersByUser_idFollowingsQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['users'],
      summary: 'Returns a list of user’s followings.',
      description: 'Returns list of users that (user_id) follows.',
      operationId: 'getUsersByUser_idFollowings',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/followings/:following_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idFollowingsByFollowing_idParams,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['users'],
      summary:
        "Returns a user's following. (use /users/{user_id} instead, to fetch the user details)",
      description: 'Returns (following_id) that is followed by (user_id).',
      operationId: 'getUsersByUser_idFollowingsByFollowing_id',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/likes/tracks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idLikesTracksParams,
    query: UsersModel.getUsersByUser_idLikesTracksQuery,
    response: { 200: t.Void(), 400: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['users'],
      summary: "Returns a list of user's liked tracks.",
      operationId: 'getUsersByUser_idLikesTracks',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/playlists', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idPlaylistsParams,
    query: UsersModel.getUsersByUser_idPlaylistsQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['users'],
      summary: "Returns a list of user's playlists.",
      operationId: 'getUsersByUser_idPlaylists',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/tracks', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idTracksParams,
    query: UsersModel.getUsersByUser_idTracksQuery,
    response: { 200: t.Void(), 401: t.Void() },
    detail: {
      tags: ['users'],
      summary: "Returns a list of user's tracks.",
      operationId: 'getUsersByUser_idTracks',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
  .get('/users/:user_id/web-profiles', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: UsersModel.getUsersByUser_idWebProfilesParams,
    query: UsersModel.getUsersByUser_idWebProfilesQuery,
    response: { 200: t.Void(), 401: t.Void(), 404: 'Error' },
    detail: {
      tags: ['users'],
      summary:
        "Returns list of user's links added to their profile (website, facebook, instagram).",
      operationId: 'getUsersByUser_idWebProfiles',
      security: [{ AuthHeader: [], ClientId: [] }],
    },
  })
