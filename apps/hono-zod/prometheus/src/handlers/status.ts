import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const statusHandler = new Hono()
  .get('/status/config', (c) => { throw new Error('Not implemented') })
  .get('/status/runtimeinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/buildinfo', (c) => { throw new Error('Not implemented') })
  .get('/status/flags', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/tsdb',
    sValidator('query', z.object({ limit: z.coerce.bigint().pipe(z.int64()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/status/tsdb/blocks', (c) => { throw new Error('Not implemented') })
  .get('/status/walreplay', (c) => { throw new Error('Not implemented') })
  .get(
    '/status/self_metrics',
    sValidator('query', z.object({ metric_name_pattern: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
