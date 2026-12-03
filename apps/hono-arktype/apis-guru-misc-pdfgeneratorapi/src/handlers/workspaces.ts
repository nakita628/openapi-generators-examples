import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const workspacesHandler = new Hono()
  .get('/workspaces/workspaceId', sValidator('query', type({ workspaceId: 'string' })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/workspaces/workspaceId',
    sValidator('query', type({ workspaceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
