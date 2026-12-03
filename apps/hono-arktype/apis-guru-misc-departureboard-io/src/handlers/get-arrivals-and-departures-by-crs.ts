import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getArrivalsAndDeparturesByCrsHandler = new Hono().get(
  '/getArrivalsAndDeparturesByCRS/:CRS',
  sValidator(
    'param',
    type({
      CRS: type('string').narrow(
        (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
      ),
    }),
  ),
  sValidator(
    'query',
    type({
      apiKey: 'string',
      'numServices?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'timeOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -239 & number.integer <= 119'),
      'timeWindow?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'serviceDetails?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filterStation?': 'string',
      'filterType?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
