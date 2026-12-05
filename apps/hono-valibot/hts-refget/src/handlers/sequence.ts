import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const sequenceHandler = new Hono()
  .get('/sequence/service-info', (c) => { throw new Error('Not implemented') })
  .get(
    '/sequence/:id',
    sValidator(
      'param',
      v.object({ id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524') }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          start: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 0, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          end: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', format: 'int32', minimum: 1, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
          ),
        }),
      ),
    ),
    sValidator('header', v.partial(v.object({ range: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sequence/:id/metadata',
    sValidator(
      'param',
      v.object({ id: v.optional(v.string(), '6681ac2f62509cfc220d78751b8dc524') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
