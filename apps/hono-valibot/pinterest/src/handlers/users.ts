import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const usersHandler = new Hono().get(
  '/users/:username/interests/follow',
  sValidator('param', v.object({ username: v.pipe(v.string(), v.regex(/(?!^\d+$)^.+$/)) })),
  sValidator(
    'query',
    v.object({
      bookmark: v.optional(v.string()),
      page_size: v.pipe(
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
          '25',
        ),
        v.metadata({ default: 25 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
