import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoryAddJsonHandler = new Hono().post(
  '/category.add.json',
  sValidator(
    'query',
    z.object({
      name: z.string(),
      parent_id: z.string().exactOptional(),
      stores_ids: z.string().default('0').exactOptional(),
      store_id: z.string().exactOptional(),
      lang_id: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
      sort_order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      created_time: z.string().exactOptional(),
      modified_time: z.string().exactOptional(),
      description: z.string().exactOptional(),
      meta_title: z.string().exactOptional(),
      meta_description: z.string().exactOptional(),
      meta_keywords: z.string().exactOptional(),
      seo_url: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
