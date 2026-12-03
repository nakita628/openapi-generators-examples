import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getSessionInfoHandler = new Hono()
  .get(
    '/getSessionInfo',
    sValidator('query', z.object({ sessionID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getSessionInfo',
    sValidator('query', z.object({ sessionID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
