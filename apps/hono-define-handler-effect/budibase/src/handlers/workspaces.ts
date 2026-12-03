import { Hono } from 'hono'
import {
  postWorkspacesHandler,
  getWorkspacesWorkspaceIdHandler,
  putWorkspacesWorkspaceIdHandler,
  deleteWorkspacesWorkspaceIdHandler,
  postWorkspacesWorkspaceIdPublishHandler,
  postWorkspacesWorkspaceIdUnpublishHandler,
  postWorkspacesWorkspaceIdImportHandler,
  postWorkspacesWorkspaceIdExportHandler,
  getWorkspacesWorkspaceIdGroupsHandler,
  postWorkspacesSearchHandler,
} from '../routes'

export const workspacesHandler = new Hono()
  .post(
    '/workspaces',
    postWorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspaceId',
    getWorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspaceId',
    putWorkspacesWorkspaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/:workspaceId',
    deleteWorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspaceId/publish',
    postWorkspacesWorkspaceIdPublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspaceId/unpublish',
    postWorkspacesWorkspaceIdUnpublishHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspaceId/import',
    postWorkspacesWorkspaceIdImportHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/:workspaceId/export',
    postWorkspacesWorkspaceIdExportHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspaceId/groups',
    getWorkspacesWorkspaceIdGroupsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces/search',
    postWorkspacesSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
