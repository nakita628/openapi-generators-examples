import { Hono } from 'hono'
import {
  getUsersSearchHandler,
  getUsersUsernameHandler,
  getUsersUsernameActivitiesFeedsHandler,
  getUsersUsernameFollowersHandler,
  getUsersUsernameFollowingHandler,
  getUsersUsernameFollowingTargetHandler,
  getUsersUsernameGpgKeysHandler,
  getUsersUsernameHeatmapHandler,
  getUsersUsernameKeysHandler,
  getUsersUsernameOrgsHandler,
  getUsersUsernameOrgsOrgPermissionsHandler,
  getUsersUsernameProjectsHandler,
  getUsersUsernameReposHandler,
  getUsersUsernameStarredHandler,
  getUsersUsernameSubscriptionsHandler,
  getUsersUsernameTokensHandler,
  postUsersUsernameTokensHandler,
  deleteUsersUsernameTokensTokenHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/search',
    getUsersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username',
    getUsersUsernameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/activities/feeds',
    getUsersUsernameActivitiesFeedsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/followers',
    getUsersUsernameFollowersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/following',
    getUsersUsernameFollowingHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/following/:target',
    getUsersUsernameFollowingTargetHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/gpg_keys',
    getUsersUsernameGpgKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/heatmap',
    getUsersUsernameHeatmapHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/keys',
    getUsersUsernameKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/orgs',
    getUsersUsernameOrgsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/orgs/:org/permissions',
    getUsersUsernameOrgsOrgPermissionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/projects',
    getUsersUsernameProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/repos',
    getUsersUsernameReposHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/starred',
    getUsersUsernameStarredHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/subscriptions',
    getUsersUsernameSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:username/tokens',
    getUsersUsernameTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:username/tokens',
    postUsersUsernameTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/users/:username/tokens/:token',
    deleteUsersUsernameTokensTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
