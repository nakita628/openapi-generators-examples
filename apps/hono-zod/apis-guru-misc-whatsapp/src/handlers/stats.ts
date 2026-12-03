import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statsHandler = new Hono()
  .get(
    '/stats/app',
    sValidator('query', z.object({ format: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/stats/db',
    sValidator('query', z.object({ format: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
