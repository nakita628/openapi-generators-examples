import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const orderInfoJsonHandler = new Hono().get(
  '/order.info.json',
  sValidator(
    'query',
    z.object({
      order_id: z.string().exactOptional(),
      id: z.string().exactOptional(),
      params: z
        .string()
        .default('order_id,customer,totals,address,items,bundles,status')
        .exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      enable_cache: z.stringbool().default(false).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
