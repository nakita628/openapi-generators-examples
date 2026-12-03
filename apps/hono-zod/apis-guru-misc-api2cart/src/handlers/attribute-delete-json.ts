import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attributeDeleteJsonHandler = new Hono().delete(
  '/attribute.delete.json',
  sValidator('query', z.object({ store_id: z.string().exactOptional(), id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
