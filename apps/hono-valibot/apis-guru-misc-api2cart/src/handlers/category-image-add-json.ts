import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoryImageAddJsonHandler = new Hono().post(
  '/category.image.add.json',
  sValidator(
    'query',
    v.object({
      category_id: v.string(),
      image_name: v.string(),
      url: v.string(),
      label: v.optional(v.string()),
      mime: v.optional(v.string()),
      type: v.picklist(['base', 'thumbnail']),
      position: v.pipe(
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
      store_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
