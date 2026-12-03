import { Hono } from 'hono'
import {
  getUsersHandler,
  getUsersUserGidHandler,
  getUsersUserGidFavoritesHandler,
  getUsersUserGidTeamMembershipsHandler,
  getUsersUserGidTeamsHandler,
  getUsersUserGidUserTaskListHandler,
  getUsersUserGidWorkspaceMembershipsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid',
    getUsersUserGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid/favorites',
    getUsersUserGidFavoritesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid/team_memberships',
    getUsersUserGidTeamMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid/teams',
    getUsersUserGidTeamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid/user_task_list',
    getUsersUserGidUserTaskListHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid/workspace_memberships',
    getUsersUserGidWorkspaceMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
