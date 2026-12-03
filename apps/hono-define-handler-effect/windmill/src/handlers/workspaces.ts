import { Hono } from 'hono'
import {
  getWorkspacesListHandler,
  getWorkspacesAllowedDomainAutoInviteHandler,
  getWorkspacesUsersHandler,
  postWorkspacesSessionWorkspaceStatusHandler,
  postWorkspacesSessionWorkspaceRetentionHandler,
  getWorkspacesListAsSuperadminHandler,
  postWorkspacesCreateHandler,
  postWorkspacesExistsHandler,
  postWorkspacesExistsUsernameHandler,
  postWorkspacesUnarchiveWorkspaceHandler,
  deleteWorkspacesDeleteWorkspaceHandler,
} from '../routes'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/list',
    getWorkspacesListHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/allowed_domain_auto_invite',
    getWorkspacesAllowedDomainAutoInviteHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/users',
    getWorkspacesUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/session_workspace_status',
    postWorkspacesSessionWorkspaceStatusHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/session_workspace_retention',
    postWorkspacesSessionWorkspaceRetentionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/list_as_superadmin',
    getWorkspacesListAsSuperadminHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/create',
    postWorkspacesCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/exists',
    postWorkspacesExistsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/exists_username',
    postWorkspacesExistsUsernameHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/unarchive/:workspace',
    postWorkspacesUnarchiveWorkspaceHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/delete/:workspace',
    deleteWorkspacesDeleteWorkspaceHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
