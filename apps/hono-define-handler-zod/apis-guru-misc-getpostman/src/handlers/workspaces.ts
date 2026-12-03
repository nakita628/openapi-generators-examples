import { Hono } from 'hono'
import {
  getWorkspacesHandler,
  postWorkspacesHandler,
  getWorkspacesWorkspaceIdHandler,
  putWorkspacesWorkspaceIdHandler,
  deleteWorkspacesWorkspaceIdHandler,
} from '../routes'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    getWorkspacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces',
    postWorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_id',
    getWorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/workspaces/:workspace_id',
    putWorkspacesWorkspaceIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/:workspace_id',
    deleteWorkspacesWorkspaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
