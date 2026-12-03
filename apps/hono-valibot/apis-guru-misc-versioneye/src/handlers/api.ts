import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get(
    '/api/v1/scans',
    sValidator('query', v.partial(v.object({ name: v.string(), per_page: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/scans/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/scans/:id/files/:file_id',
    sValidator('param', v.object({ id: v.string(), file_id: v.string() })),
    sValidator('query', v.partial(v.object({ per_page: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
