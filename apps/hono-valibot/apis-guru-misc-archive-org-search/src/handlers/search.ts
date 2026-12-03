import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const searchHandler = new Hono()
  .get(
    '/search/v1/fields',
    sValidator('query', v.partial(v.object({ callback: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/organic',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.string()),
        field: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          'identifier',
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        total_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        callback: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/scrape',
    sValidator(
      'query',
      v.object({
        q: v.optional(v.string()),
        field: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          'identifier',
        ),
        sort: v.optional(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(250))),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(10000),
            ),
            '1000',
          ),
          v.metadata({ default: 1000 }),
        ),
        cursor: v.optional(v.string()),
        total_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
        callback: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
