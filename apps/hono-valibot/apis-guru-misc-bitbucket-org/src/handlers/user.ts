import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get('/user/emails', (c) => { throw new Error('Not implemented') })
  .get('/user/emails/:email', sValidator('param', v.object({ email: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/permissions/repositories',
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/permissions/workspaces',
    sValidator('query', v.partial(v.object({ q: v.string(), sort: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
