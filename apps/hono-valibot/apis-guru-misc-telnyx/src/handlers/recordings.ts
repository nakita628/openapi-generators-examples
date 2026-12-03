import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const recordingsHandler = new Hono()
  .get(
    '/recordings',
    sValidator(
      'query',
      v.object({
        'filter[conference_id]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['428c31b6-7af4-4bcb-b7f5-5013ef9657c1'] })),
        ),
        'filter[created_at][gte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'filter[created_at][lte]': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
        ),
        'page[number]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        'page[size]': v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/recordings/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
