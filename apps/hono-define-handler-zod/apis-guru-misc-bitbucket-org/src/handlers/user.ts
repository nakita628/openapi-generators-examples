import { Hono } from 'hono'
import {
  getUserHandler,
  getUserEmailsHandler,
  getUserEmailsEmailHandler,
  getUserPermissionsRepositoriesHandler,
  getUserPermissionsWorkspacesHandler,
} from '../routes'

export const userHandler = new Hono()
  .get(
    '/user',
    getUserHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/emails',
    getUserEmailsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/emails/:email',
    getUserEmailsEmailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/permissions/repositories',
    getUserPermissionsRepositoriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/permissions/workspaces',
    getUserPermissionsWorkspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
