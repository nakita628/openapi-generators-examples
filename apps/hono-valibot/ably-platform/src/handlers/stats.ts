import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const statsHandler = new Hono().get(
  '/stats',
  sValidator(
    'query',
    v.object({
      format: v.optional(v.picklist(['json', 'jsonp', 'msgpack', 'html'])),
      start: v.optional(v.string()),
      limit: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          '100',
        ),
        v.metadata({ default: 100 }),
      ),
      end: v.optional(v.string(), 'now'),
      direction: v.optional(v.picklist(['forwards', 'backwards']), 'backwards'),
      unit: v.optional(v.picklist(['minute', 'hour', 'day', 'month']), 'minute'),
    }),
  ),
  sValidator('header', v.partial(v.object({ 'x-ably-version': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
