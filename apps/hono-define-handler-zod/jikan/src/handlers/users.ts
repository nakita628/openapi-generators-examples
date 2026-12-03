import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersUserbyidIdHandler,
  getUsersUsernameFullHandler,
  getUsersUsernameHandler,
  getUsersUsernameStatisticsHandler,
  getUsersUsernameFavoritesHandler,
  getUsersUsernameUserupdatesHandler,
  getUsersUsernameAboutHandler,
  getUsersUsernameHistoryHandler,
  getUsersUsernameFriendsHandler,
  getUsersUsernameAnimelistHandler,
  getUsersUsernameMangalistHandler,
  getUsersUsernameReviewsHandler,
  getUsersUsernameRecommendationsHandler,
  getUsersUsernameClubsHandler,
  getUsersUsernameExternalHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/userbyid/:id',
    getUsersUserbyidIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/full',
    getUsersUsernameFullHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username',
    getUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/statistics',
    getUsersUsernameStatisticsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/favorites',
    getUsersUsernameFavoritesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/userupdates',
    getUsersUsernameUserupdatesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/about',
    getUsersUsernameAboutHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/history',
    getUsersUsernameHistoryHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/friends',
    getUsersUsernameFriendsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/animelist',
    getUsersUsernameAnimelistHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/mangalist',
    getUsersUsernameMangalistHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/reviews',
    getUsersUsernameReviewsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/recommendations',
    getUsersUsernameRecommendationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/clubs',
    getUsersUsernameClubsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/external',
    getUsersUsernameExternalHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
