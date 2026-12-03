import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountCartListJsonHandler = new Hono().get(
  '/account.cart.list.json',
  sValidator(
    'query',
    z.object({
      params: z.string().default('force_all').exactOptional(),
      exclude: z.string().exactOptional(),
      request_from_date: z.string().exactOptional(),
      request_to_date: z.string().exactOptional(),
      store_url: z.string().exactOptional(),
      store_key: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
