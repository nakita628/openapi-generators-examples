import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CryptoHistoricalLocSchema, CryptoLatestLocSchema, SortSchema } from '../components'

export const v1beta3Handler = new Hono()
  .get(
    '/v1beta3/crypto/:loc/bars',
    sValidator('param', type({ loc: CryptoHistoricalLocSchema })),
    sValidator(
      'query',
      type({
        symbols: 'string',
        timeframe: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'page_token?': 'string',
        'sort?': type(SortSchema).and('string'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/bars',
    sValidator('param', type({ loc: CryptoLatestLocSchema })),
    sValidator('query', type({ symbols: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/orderbooks',
    sValidator('param', type({ loc: CryptoLatestLocSchema })),
    sValidator('query', type({ symbols: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/quotes',
    sValidator('param', type({ loc: CryptoLatestLocSchema })),
    sValidator('query', type({ symbols: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/latest/trades',
    sValidator('param', type({ loc: CryptoLatestLocSchema })),
    sValidator('query', type({ symbols: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/quotes',
    sValidator('param', type({ loc: CryptoHistoricalLocSchema })),
    sValidator(
      'query',
      type({
        symbols: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'page_token?': 'string',
        'sort?': type(SortSchema).and('string'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/snapshots',
    sValidator('param', type({ loc: CryptoLatestLocSchema })),
    sValidator('query', type({ symbols: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1beta3/crypto/:loc/trades',
    sValidator('param', type({ loc: CryptoHistoricalLocSchema })),
    sValidator(
      'query',
      type({
        symbols: 'string',
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 10000'),
        'page_token?': 'string',
        'sort?': type(SortSchema).and('string'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
