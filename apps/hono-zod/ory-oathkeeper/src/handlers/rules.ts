import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const rulesHandler = new Hono()
  .get(
    '/rules',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/rules/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
