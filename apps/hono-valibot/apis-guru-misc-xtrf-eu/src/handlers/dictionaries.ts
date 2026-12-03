import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CurrencyHistoryDTOSchema } from '../components'

export const dictionariesHandler = new Hono()
  .get('/dictionaries/active', (c) => { throw new Error('Not implemented') })
  .get('/dictionaries/all', (c) => { throw new Error('Not implemented') })
  .get(
    '/dictionaries/currency/:isoCode/exchangeRate',
    sValidator('param', v.object({ isoCode: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dictionaries/currency/:isoCode/exchangeRate',
    sValidator('param', v.object({ isoCode: v.string() })),
    sValidator('json', CurrencyHistoryDTOSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/active',
    sValidator('param', v.object({ type: v.string() })),
    sValidator('query', v.partial(v.object({ nameEquals: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/all',
    sValidator('param', v.object({ type: v.string() })),
    sValidator('query', v.partial(v.object({ nameEquals: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/dictionaries/:type/:id',
    sValidator(
      'param',
      v.object({
        type: v.string(),
        id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
