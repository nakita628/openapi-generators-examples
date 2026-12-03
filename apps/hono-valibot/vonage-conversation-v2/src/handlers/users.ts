import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono().get(
  '/users',
  sValidator(
    'query',
    v.object({
      page_size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(100),
          ),
          '10',
        ),
        v.metadata({ default: 10 }),
      ),
      order: v.optional(v.picklist(['asc', 'desc']), 'asc'),
      cursor: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
