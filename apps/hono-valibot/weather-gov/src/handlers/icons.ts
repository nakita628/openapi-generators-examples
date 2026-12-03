import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const iconsHandler = new Hono()
  .get(
    '/icons/:set/:timeOfDay/:first',
    sValidator('param', v.object({ set: v.string(), timeOfDay: v.string(), first: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          size: v.union([
            v.picklist(['small', 'medium', 'large']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(500),
            ),
          ]),
          fontsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(24),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/icons/:set/:timeOfDay/:first/:second',
    sValidator(
      'param',
      v.object({ set: v.string(), timeOfDay: v.string(), first: v.string(), second: v.string() }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          size: v.union([
            v.picklist(['small', 'medium', 'large']),
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(10),
              v.maxValue(500),
            ),
          ]),
          fontsize: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 2, maximum: 24 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(2),
            v.maxValue(24),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/icons', (c) => { throw new Error('Not implemented') })
