import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deleteSessionHandler = new Hono()
  .get(
    '/deleteSession',
    sValidator('query', z.object({ sessionID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/deleteSession',
    sValidator('query', z.object({ sessionID: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
