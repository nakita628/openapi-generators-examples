import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews/:project-id',
    sValidator(
      'param',
      v.object({
        'project-id': v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        base: v.string(),
        'external-id': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        'review-url': v.optional(v.string()),
        'callback-url': v.optional(v.string()),
        'callback-secret': v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/codereviews/:review-id',
    sValidator('param', v.object({ 'review-id': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
