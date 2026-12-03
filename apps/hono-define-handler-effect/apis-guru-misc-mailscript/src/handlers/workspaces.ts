import { Hono } from 'hono'
import { getWorkspacesHandler, postWorkspacesHandler } from '../routes'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces',
    getWorkspacesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/workspaces',
    postWorkspacesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
