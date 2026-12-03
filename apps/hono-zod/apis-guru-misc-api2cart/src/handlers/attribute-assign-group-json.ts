import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attributeAssignGroupJsonHandler = new Hono().post(
  '/attribute.assign.group.json',
  sValidator(
    'query',
    z.object({
      id: z.string(),
      group_id: z.string(),
      attribute_set_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
