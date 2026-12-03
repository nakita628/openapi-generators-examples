import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const itemTypesHandler = new Hono().get(
  '/item_types',
  sValidator(
    'query',
    z.object({ group_id: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
