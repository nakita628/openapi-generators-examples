import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  sValidator(
    'query',
    v.object({
      size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100000000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100000000),
          ),
          '102400',
        ),
        v.metadata({ default: 102400 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
