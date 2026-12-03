import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoryAddJsonHandler = new Hono().post(
  '/category.add.json',
  sValidator(
    'query',
    v.object({
      name: v.string(),
      parent_id: v.optional(v.string()),
      stores_ids: v.optional(v.string(), '0'),
      store_id: v.optional(v.string()),
      lang_id: v.optional(v.string()),
      avail: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      sort_order: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '0',
        ),
        v.metadata({ default: 0 }),
      ),
      created_time: v.optional(v.string()),
      modified_time: v.optional(v.string()),
      description: v.optional(v.string()),
      meta_title: v.optional(v.string()),
      meta_description: v.optional(v.string()),
      meta_keywords: v.optional(v.string()),
      seo_url: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
