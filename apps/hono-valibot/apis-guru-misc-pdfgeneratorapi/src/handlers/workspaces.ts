import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/workspaceId',
    sValidator('query', v.object({ workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/workspaceId',
    sValidator('query', v.object({ workspaceId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
