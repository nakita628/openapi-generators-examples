import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attributeUpdateJsonHandler = new Hono().post(
  '/attribute.update.json',
  sValidator(
    'query',
    z.object({
      id: z.string(),
      name: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
