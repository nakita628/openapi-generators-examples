import { Hono } from 'hono'
import {
  getUsersUserGidNotificationsHandler,
  postUsersUserGidNotificationsMarkReadHandler,
  postUsersUserGidNotificationsMarkUnreadHandler,
  getUsersUserGidTeamMembershipsHandler,
  getUsersUserGidTeamsHandler,
  getUsersUserGidUserTaskListHandler,
  getUsersHandler,
  getUsersUserGidHandler,
  putUsersUserGidHandler,
  getUsersUserGidFavoritesHandler,
  getUsersUserGidWorkspaceMembershipsHandler,
} from '../routes'

export const usersHandler = new Hono()
  .get(
    '/users/:user_gid/notifications',
    getUsersUserGidNotificationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_gid/notifications/markRead',
    postUsersUserGidNotificationsMarkReadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/users/:user_gid/notifications/markUnread',
    postUsersUserGidNotificationsMarkUnreadHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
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
    '/users',
    getUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid',
    getUsersUserGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/users/:user_gid',
    putUsersUserGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid/favorites',
    getUsersUserGidFavoritesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:user_gid/workspace_memberships',
    getUsersUserGidWorkspaceMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
