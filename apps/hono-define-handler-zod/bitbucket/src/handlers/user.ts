import { Hono } from 'hono'
import {
  getUserHandler,
  getUserEmailsHandler,
  getUserEmailsEmailHandler,
  getUserWorkspacesHandler,
  getUserWorkspacesWorkspacePermissionHandler,
  getUserWorkspacesWorkspacePermissionsRepositoriesHandler,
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
    '/user/workspaces',
    getUserWorkspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/workspaces/:workspace/permission',
    getUserWorkspacesWorkspacePermissionHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/user/workspaces/:workspace/permissions/repositories',
    getUserWorkspacesWorkspacePermissionsRepositoriesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
