import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const contactsHandler = new Hono().get(
  '/contacts',
  sValidator(
    'query',
    v.object({
      search_key: v.string(),
      query_presence_status: v.optional(v.string()),
      page_size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 25 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(25),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      next_page_token: v.optional(v.string()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
