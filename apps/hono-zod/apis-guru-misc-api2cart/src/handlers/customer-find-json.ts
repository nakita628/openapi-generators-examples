import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const customerFindJsonHandler = new Hono().get(
  '/customer.find.json',
  sValidator(
    'query',
    z.object({
      find_value: z.string(),
      find_where: z.string().default('email').exactOptional(),
      find_params: z.string().default('whole_words').exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
