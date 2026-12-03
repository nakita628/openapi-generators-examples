import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attributeUnassignSetJsonHandler = new Hono().post(
  '/attribute.unassign.set.json',
  sValidator('query', z.object({ id: z.string(), attribute_set_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
