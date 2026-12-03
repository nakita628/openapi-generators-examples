import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attributeUnassignGroupJsonHandler = new Hono().post(
  '/attribute.unassign.group.json',
  sValidator('query', z.object({ id: z.string(), group_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
