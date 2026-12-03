import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EventTypeNameSchema } from '../components'

export const eventsHandler = new Hono().get(
  '/events',
  sValidator(
    'query',
    v.object({
      after: v.optional(v.string()),
      per_page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(200),
          ),
          '50',
        ),
        v.metadata({ default: 50 }),
      ),
      order_by: v.optional(v.string(), 'id[DESC]'),
      event_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(EventTypeNameSchema),
        ),
      ),
      filter: v.optional(v.string()),
      to: v.optional(v.string()),
      from: v.optional(v.string()),
    }),
  ),
  sValidator('header', v.partial(v.object({ 'skip-count': v.string() }))),
  (c) => { throw new Error('Not implemented') },
)
