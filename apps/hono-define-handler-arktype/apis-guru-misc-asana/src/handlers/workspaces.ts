import { Hono } from 'hono'
import {
  getWorkspacesHandler,
  getWorkspacesWorkspaceGidHandler,
  putWorkspacesWorkspaceGidHandler,
  postWorkspacesWorkspaceGidAddUserHandler,
  getWorkspacesWorkspaceGidAuditLogEventsHandler,
  getWorkspacesWorkspaceGidCustomFieldsHandler,
  getWorkspacesWorkspaceGidProjectsHandler,
  postWorkspacesWorkspaceGidProjectsHandler,
  postWorkspacesWorkspaceGidRemoveUserHandler,
  getWorkspacesWorkspaceGidTagsHandler,
  postWorkspacesWorkspaceGidTagsHandler,
  getWorkspacesWorkspaceGidTasksSearchHandler,
  getWorkspacesWorkspaceGidTeamsHandler,
  getWorkspacesWorkspaceGidTypeaheadHandler,
  getWorkspacesWorkspaceGidUsersHandler,
  getWorkspacesWorkspaceGidWorkspaceMembershipsHandler,
} from '../routes'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    getWorkspacesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid',
    getWorkspacesWorkspaceGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspace_gid',
    putWorkspacesWorkspaceGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspace_gid/addUser',
    postWorkspacesWorkspaceGidAddUserHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/audit_log_events',
    getWorkspacesWorkspaceGidAuditLogEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/custom_fields',
    getWorkspacesWorkspaceGidCustomFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/projects',
    getWorkspacesWorkspaceGidProjectsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspace_gid/projects',
    postWorkspacesWorkspaceGidProjectsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspace_gid/removeUser',
    postWorkspacesWorkspaceGidRemoveUserHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/tags',
    getWorkspacesWorkspaceGidTagsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspace_gid/tags',
    postWorkspacesWorkspaceGidTagsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/tasks/search',
    getWorkspacesWorkspaceGidTasksSearchHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/teams',
    getWorkspacesWorkspaceGidTeamsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/typeahead',
    getWorkspacesWorkspaceGidTypeaheadHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/users',
    getWorkspacesWorkspaceGidUsersHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_gid/workspace_memberships',
    getWorkspacesWorkspaceGidWorkspaceMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
