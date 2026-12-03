import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const responseHeadersHandler = new Hono()
  .get(
    '/response-headers',
    sValidator('query', z.object({ freeform: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/response-headers',
    sValidator('query', z.object({ freeform: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
