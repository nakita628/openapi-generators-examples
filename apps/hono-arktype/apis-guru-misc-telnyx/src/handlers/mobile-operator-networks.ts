import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mobileOperatorNetworksHandler = new Hono().get(
  '/mobile_operator_networks',
  sValidator(
    'query',
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
      'filter[name][starts_with]?': 'string',
      'filter[name][contains]?': 'string',
      'filter[name][ends_with]?': 'string',
      'filter[country_code]?': 'string',
      'filter[mcc]?': 'string',
      'filter[mnc]?': 'string',
      'filter[tadig]?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
