import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const customerGroupAddJsonHandler = new Hono().post(
  '/customer.group.add.json',
  sValidator(
    'query',
    z.object({
      name: z.string(),
      store_id: z.string().exactOptional(),
      stores_ids: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
