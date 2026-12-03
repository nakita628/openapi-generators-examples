import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/countries',
    sValidator(
      'query',
      type({
        marketId: 'string',
        'regionTypeId?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'regionName?': 'string',
        'sort?': "'key' | 'label'",
        'order?': "'ascending' | 'descending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/countries/:countryKey',
    sValidator('param', type({ countryKey: 'string' })),
    sValidator(
      'query',
      type({
        marketId: 'string',
        'sort?': "'key' | 'label'",
        'order?': "'ascending' | 'descending'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
