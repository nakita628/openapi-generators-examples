import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const customerInfoJsonHandler = new Hono().get(
  '/customer.info.json',
  sValidator(
    'query',
    z.object({
      id: z.string(),
      params: z.string().default('id,email,first_name,last_name').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
