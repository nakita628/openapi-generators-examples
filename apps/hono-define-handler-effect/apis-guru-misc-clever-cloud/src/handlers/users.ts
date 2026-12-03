import { Hono } from 'hono'
import {
  postUsersHandler,
  getUsersIdHandler,
  getUsersIdApplicationsHandler,
  getUsersUserIdGitInfoHandler,
} from '../routes'

export const usersHandler = new Hono()
  .post(
    '/users',
    postUsersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id',
    getUsersIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:id/applications',
    getUsersIdApplicationsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/users/:userId/git-info',
    getUsersUserIdGitInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
