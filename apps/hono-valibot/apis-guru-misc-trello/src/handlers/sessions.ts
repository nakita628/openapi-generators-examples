import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SessionsSchema, SessionsStatusSchema } from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', SessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/socket',
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession',
    sValidator('param', v.object({ idSession: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', SessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession/status',
    sValidator('param', v.object({ idSession: v.string() })),
    sValidator('query', v.object({ key: v.string(), token: v.string() })),
    sValidator('json', SessionsStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
