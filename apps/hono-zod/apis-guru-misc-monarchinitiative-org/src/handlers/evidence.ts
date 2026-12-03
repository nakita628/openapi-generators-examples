import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const evidenceHandler = new Hono()
  .get('/evidence/graph/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/evidence/graph/:id/table',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({ is_publication: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
