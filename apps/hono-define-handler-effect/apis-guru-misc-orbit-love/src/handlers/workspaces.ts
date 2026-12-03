import { Hono } from 'hono'
import { getWorkspacesHandler, getWorkspacesWorkspaceSlugHandler } from '../routes'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    getWorkspacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/workspaces/:workspace_slug',
    getWorkspacesWorkspaceSlugHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
