import { Hono } from 'hono'
import {
  getMeHandler,
  getMeActivitiesHandler,
  getMeActivitiesAllOwnHandler,
  getMeActivitiesTracksHandler,
  getMeConnectionsHandler,
  getMeConnectionsConnectionIdHandler,
  getMeFavoritesIdsHandler,
  getMeFollowersHandler,
  getMeFollowersFollowerIdHandler,
  getMeFollowingsHandler,
  getMeFollowingsTracksHandler,
  getMeFollowingsUserIdHandler,
  putMeFollowingsUserIdHandler,
  deleteMeFollowingsUserIdHandler,
  getMeLikesTracksHandler,
  getMePlaylistsHandler,
  getMePlaylistsPlaylistIdHandler,
  getMeTracksHandler,
  getMeTracksTrackIdHandler,
} from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/activities',
    getMeActivitiesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/activities/all/own',
    getMeActivitiesAllOwnHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/activities/tracks',
    getMeActivitiesTracksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/connections',
    getMeConnectionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/connections/:connection_id',
    getMeConnectionsConnectionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/favorites/ids',
    getMeFavoritesIdsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/followers',
    getMeFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/followers/:follower_id',
    getMeFollowersFollowerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/followings',
    getMeFollowingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/followings/tracks',
    getMeFollowingsTracksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/followings/:user_id',
    getMeFollowingsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/me/followings/:user_id',
    putMeFollowingsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/followings/:user_id',
    deleteMeFollowingsUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/likes/tracks',
    getMeLikesTracksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/playlists',
    getMePlaylistsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/playlists/:playlist_id',
    getMePlaylistsPlaylistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/tracks',
    getMeTracksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/tracks/:track_id',
    getMeTracksTrackIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
