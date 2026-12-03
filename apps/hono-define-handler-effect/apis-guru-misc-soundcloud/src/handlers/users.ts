import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersUserIdHandler,
  getUsersUserIdCommentsHandler,
  getUsersUserIdFavoritesHandler,
  getUsersUserIdFollowersHandler,
  getUsersUserIdFollowingsHandler,
  getUsersUserIdFollowingsFollowingIdHandler,
  getUsersUserIdLikesTracksHandler,
  getUsersUserIdPlaylistsHandler,
  getUsersUserIdTracksHandler,
  getUsersUserIdWebProfilesHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id',
    getUsersUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/comments',
    getUsersUserIdCommentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/favorites',
    getUsersUserIdFavoritesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/followers',
    getUsersUserIdFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/followings',
    getUsersUserIdFollowingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/followings/:following_id',
    getUsersUserIdFollowingsFollowingIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/likes/tracks',
    getUsersUserIdLikesTracksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/playlists',
    getUsersUserIdPlaylistsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/tracks',
    getUsersUserIdTracksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_id/web-profiles',
    getUsersUserIdWebProfilesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
