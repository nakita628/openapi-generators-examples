import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/workspaceId',
    sValidator('query', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/workspaceId',
    sValidator('query', z.object({ workspaceId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
