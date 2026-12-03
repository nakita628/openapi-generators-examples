import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attributeAssignSetJsonHandler = new Hono().post(
  '/attribute.assign.set.json',
  sValidator(
    'query',
    z.object({
      id: z.string(),
      group_id: z.string().exactOptional(),
      attribute_set_id: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
