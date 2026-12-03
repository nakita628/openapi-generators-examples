import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const logsHandler = new Hono()
  .get('/logs/:log_id', sValidator('param', v.object({ log_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/logs',
    sValidator(
      'query',
      v.object({
        type: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
        ),
        page_cursor: v.optional(v.string()),
        begin: v.optional(v.string()),
        end: v.optional(v.string()),
        actor_id: v.optional(v.string()),
        actor_email: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
