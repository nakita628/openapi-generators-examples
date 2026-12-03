import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/projects/:id:.format',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), '.format': z.string() })),
    sValidator('query', z.object({ format: z.enum(['json', 'xml']).default('xml') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/projects:.format',
    sValidator('param', z.object({ '.format': z.string() })),
    sValidator(
      'query',
      z.object({ updatedSince: z.iso.date(), format: z.enum(['json', 'xml']).default('json') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
