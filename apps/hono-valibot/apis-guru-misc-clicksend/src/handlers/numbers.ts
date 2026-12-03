import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const numbersHandler = new Hono()
  .get('/numbers', (c) => { throw new Error('Not implemented') })
  .post(
    '/numbers/buy/:dedicated_number',
    sValidator('param', v.object({ dedicated_number: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/numbers/search/:country?:search=1&:search_type=2',
    sValidator(
      'param',
      v.object({
        country: v.string(),
        search: v.string(),
        search_type: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
