import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const attributeListJsonHandler = new Hono().get(
  '/attribute.list.json',
  sValidator(
    'query',
    z.object({
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      type: z.string().exactOptional(),
      attribute_ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('id,name,code,type').exactOptional(),
      exclude: z.string().exactOptional(),
      response_fields: z.string().exactOptional(),
      visible: z.stringbool().exactOptional(),
      required: z.stringbool().exactOptional(),
      system: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
