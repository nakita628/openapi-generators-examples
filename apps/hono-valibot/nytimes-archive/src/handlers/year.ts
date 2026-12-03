import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const yearHandler = new Hono().get(
  '/:year/:month.json',
  sValidator(
    'param',
    v.object({
      year: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1851, maximum: 2030 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1851),
            v.maxValue(2030),
          ),
          '2016',
        ),
        v.metadata({ default: 2016 }),
      ),
      month: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 12 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(12),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
