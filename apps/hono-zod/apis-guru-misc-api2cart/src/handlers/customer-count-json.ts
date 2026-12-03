import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const customerCountJsonHandler = new Hono().get(
  '/customer.count.json',
  sValidator(
    'query',
    z.object({
      group_id: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      customer_list_id: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
