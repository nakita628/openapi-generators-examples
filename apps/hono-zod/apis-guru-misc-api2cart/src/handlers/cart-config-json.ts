import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cartConfigJsonHandler = new Hono().get(
  '/cart.config.json',
  sValidator(
    'query',
    z.object({
      params: z.string().default('store_name,store_url,db_prefix').exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
