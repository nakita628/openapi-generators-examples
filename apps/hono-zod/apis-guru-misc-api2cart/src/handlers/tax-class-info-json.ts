import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const taxClassInfoJsonHandler = new Hono().get(
  '/tax.class.info.json',
  sValidator(
    'query',
    z.object({
      tax_class_id: z.string(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('tax_class_id,name,avail').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
