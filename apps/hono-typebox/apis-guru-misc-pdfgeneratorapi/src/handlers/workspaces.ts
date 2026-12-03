import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/workspaceId',
    tbValidator('query', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/workspaceId',
    tbValidator('query', Type.Object({ workspaceId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
