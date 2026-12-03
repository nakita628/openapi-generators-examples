import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const inventoryCoverageHandler = new Hono().get(
  '/inventory_coverage',
  sValidator(
    'query',
    v.object({
      'filter[npa]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Filter by npa'),
        ),
      ),
      'filter[nxx]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Filter by nxx'),
        ),
      ),
      'filter[administrative_area]': v.optional(
        v.pipe(v.string(), v.description('Filter by administrative area')),
      ),
      'filter[number_type]': v.optional(
        v.pipe(v.picklist(['did', 'toll-free']), v.description('Filter by number type')),
      ),
      'filter[phone_number_type]': v.optional(
        v.pipe(
          v.picklist(['local', 'toll_free', 'national', 'mobile', 'landline', 'shared_cost']),
          v.description('Filter by phone number type'),
        ),
      ),
      'filter[country_code]': v.optional(
        v.pipe(v.picklist(['US', 'CA', 'GB']), v.description('Filter by country. Defaults to US')),
      ),
      'filter[count]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description('Include count in the result'),
        ),
      ),
      'filter[groupBy]': v.pipe(
        v.picklist(['rate_center', 'locality', 'npa', 'national_destination_code', 'nxx']),
        v.description('Filter to group results'),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
