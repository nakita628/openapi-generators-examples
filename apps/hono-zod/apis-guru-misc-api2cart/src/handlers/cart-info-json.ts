import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartInfoJsonHandler = new Hono().get(
  '/cart.info.json',
  sValidator(
    'query',
    z.object({
      params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
