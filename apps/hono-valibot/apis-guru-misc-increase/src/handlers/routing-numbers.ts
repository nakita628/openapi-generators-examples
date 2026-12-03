import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const routingNumbersHandler = new Hono().get(
  '/routing_numbers',
  sValidator(
    'query',
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      routing_number: v.pipe(
        v.pipe(v.string(), v.codePoints(9)),
        v.description('Filter financial institutions by routing number.'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
