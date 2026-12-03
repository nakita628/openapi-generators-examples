import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const operationsHandler = new Hono()
  .get('/operations/schema_changes', (c) => { throw new Error('Not implemented') })
  .post(
    '/operations/snapshot',
    sValidator('query', v.object({ snapshot_path: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/operations/vote', (c) => { throw new Error('Not implemented') })
  .post('/operations/cache/clear', (c) => { throw new Error('Not implemented') })
  .post('/operations/db/compact', (c) => { throw new Error('Not implemented') })
