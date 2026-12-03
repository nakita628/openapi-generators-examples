import { Hono } from 'hono'
import { getWorkspacesWorkspaceIdHandler, deleteWorkspacesWorkspaceIdHandler } from '../routes'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/workspaceId',
    getWorkspacesWorkspaceIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/workspaces/workspaceId',
    deleteWorkspacesWorkspaceIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
