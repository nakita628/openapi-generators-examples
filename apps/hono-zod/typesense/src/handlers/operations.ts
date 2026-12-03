import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const operationsHandler = new Hono()
  .get('/operations/schema_changes', (c) => { throw new Error('Not implemented') })
  .post(
    '/operations/snapshot',
    sValidator('query', z.object({ snapshot_path: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/operations/vote', (c) => { throw new Error('Not implemented') })
  .post('/operations/cache/clear', (c) => { throw new Error('Not implemented') })
  .post('/operations/db/compact', (c) => { throw new Error('Not implemented') })
