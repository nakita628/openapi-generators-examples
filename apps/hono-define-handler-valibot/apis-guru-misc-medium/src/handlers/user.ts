import { Hono } from 'hono'
import {
  getUserIdForUsernameHandler,
  getUserUserIdHandler,
  getUserUserIdArticlesHandler,
  getUserUserIdFollowersHandler,
  getUserUserIdFollowingHandler,
  getUserUserIdInterestsHandler,
  getUserUserIdListsHandler,
  getUserUserIdPublicationsHandler,
  getUserUserIdTopArticlesHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user/id_for/:username',
    getUserIdForUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:user_id',
    getUserUserIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:user_id/articles',
    getUserUserIdArticlesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:user_id/followers',
    getUserUserIdFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:user_id/following',
    getUserUserIdFollowingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:user_id/interests',
    getUserUserIdInterestsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:user_id/lists',
    getUserUserIdListsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:user_id/publications',
    getUserUserIdPublicationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/:user_id/top_articles',
    getUserUserIdTopArticlesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
