import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statsHandler = new Hono()
  .get('/stats', (c) => { throw new Error('Not implemented') })
  .get(
    '/stats/history',
    sValidator('query', z.object({ keys: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
