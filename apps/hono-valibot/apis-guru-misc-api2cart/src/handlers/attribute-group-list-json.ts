import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const attributeGroupListJsonHandler = new Hono().get(
  '/attribute.group.list.json',
  sValidator(
    'query',
    v.object({
      start: v.pipe(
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
      count: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      lang_id: v.optional(v.string()),
      params: v.optional(v.string(), 'id,name'),
      exclude: v.optional(v.string()),
      response_fields: v.optional(v.string()),
      attribute_set_id: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
