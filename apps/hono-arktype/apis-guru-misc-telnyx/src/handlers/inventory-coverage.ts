import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const inventoryCoverageHandler = new Hono().get(
  '/inventory_coverage',
  sValidator(
    'query',
    type({
      'filter[npa]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Filter by npa'),
      'filter[nxx]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Filter by nxx'),
      'filter[administrative_area]?': type('string').describe('Filter by administrative area'),
      'filter[number_type]?': type("'did' | 'toll-free'").describe('Filter by number type'),
      'filter[phone_number_type]?': type(
        "'local' | 'toll_free' | 'national' | 'mobile' | 'landline' | 'shared_cost'",
      ).describe('Filter by phone number type'),
      'filter[country_code]?': type("'US' | 'CA' | 'GB'").describe(
        'Filter by country. Defaults to US',
      ),
      'filter[count]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Include count in the result'),
      'filter[groupBy]': type(
        "'rate_center' | 'locality' | 'npa' | 'national_destination_code' | 'nxx'",
      ).describe('Filter to group results'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
