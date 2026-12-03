import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const healthHandler = new Hono()
  .get(
    '/health/status',
    sValidator('query', z.object({ force: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/health/detailed', (c) => { throw new Error('Not implemented') })
