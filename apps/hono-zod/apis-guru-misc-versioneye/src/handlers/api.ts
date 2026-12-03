import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get(
    '/api/v1/scans',
    sValidator(
      'query',
      z.object({ name: z.string().exactOptional(), per_page: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/scans/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/scans/:id/files/:file_id',
    sValidator('param', z.object({ id: z.string(), file_id: z.string() })),
    sValidator('query', z.object({ per_page: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
