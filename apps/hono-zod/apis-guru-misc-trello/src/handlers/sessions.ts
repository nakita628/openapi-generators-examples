import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SessionsSchema, SessionsStatusSchema } from '../components'

export const sessionsHandler = new Hono()
  .post(
    '/sessions',
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', SessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/socket',
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession',
    sValidator('param', z.object({ idSession: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', SessionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sessions/:idSession/status',
    sValidator('param', z.object({ idSession: z.string() })),
    sValidator('query', z.object({ key: z.string(), token: z.string() })),
    sValidator('json', SessionsStatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
