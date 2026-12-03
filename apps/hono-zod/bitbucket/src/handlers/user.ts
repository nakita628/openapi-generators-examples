import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get('/user/emails', (c) => { throw new Error('Not implemented') })
  .get('/user/emails/:email', sValidator('param', z.object({ email: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/workspaces',
    sValidator(
      'query',
      z.object({ sort: z.string().exactOptional(), administrator: z.stringbool().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permission',
    sValidator('param', z.object({ workspace: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/workspaces/:workspace/permissions/repositories',
    sValidator('param', z.object({ workspace: z.string() })),
    sValidator(
      'query',
      z.object({ q: z.string().exactOptional(), sort: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
