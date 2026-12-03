import { Hono } from 'hono'
import {
  getUserAccountHandler,
  getUserAccountAnalyticsHandler,
  getUserAccountAnalyticsTopPinsHandler,
  getUserAccountAnalyticsTopVideoPinsHandler,
  getUserAccountBusinessesHandler,
  getUserAccountFollowersHandler,
  getUserAccountFollowingHandler,
  getUserAccountFollowingBoardsHandler,
  postUserAccountFollowingUsernameHandler,
  getUserAccountWebsitesHandler,
  postUserAccountWebsitesHandler,
  deleteUserAccountWebsitesHandler,
  getUserAccountWebsitesVerificationHandler,
} from '../routes'

export const userAccountHandler = new Hono()
  .get(
    '/user_account',
    getUserAccountHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/analytics',
    getUserAccountAnalyticsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/analytics/top_pins',
    getUserAccountAnalyticsTopPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/analytics/top_video_pins',
    getUserAccountAnalyticsTopVideoPinsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/businesses',
    getUserAccountBusinessesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/followers',
    getUserAccountFollowersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/following',
    getUserAccountFollowingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/following/boards',
    getUserAccountFollowingBoardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_account/following/:username',
    postUserAccountFollowingUsernameHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/websites',
    getUserAccountWebsitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/user_account/websites',
    postUserAccountWebsitesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/user_account/websites',
    deleteUserAccountWebsitesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user_account/websites/verification',
    getUserAccountWebsitesVerificationHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
