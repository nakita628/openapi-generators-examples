import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productFindJsonHandler = new Hono().get(
  '/product.find.json',
  sValidator(
    'query',
    z.object({
      find_value: z.string(),
      find_where: z.string().default('name').exactOptional(),
      find_params: z.string().default('whole_words').exactOptional(),
      find_what: z.string().default('product').exactOptional(),
      lang_id: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
