import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const operationsHandler = new Hono()
  .get('/operations/schema_changes', (c) => { throw new Error('Not implemented') })
  .post(
    '/operations/snapshot',
    tbValidator('query', Type.Object({ snapshot_path: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/operations/vote', (c) => { throw new Error('Not implemented') })
  .post('/operations/cache/clear', (c) => { throw new Error('Not implemented') })
  .post('/operations/db/compact', (c) => { throw new Error('Not implemented') })
