import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attributeCountJsonHandler = new Hono().get(
  '/attribute.count.json',
  sValidator(
    'query',
    z.object({
      type: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      visible: z.stringbool().exactOptional(),
      required: z.stringbool().exactOptional(),
      system: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
