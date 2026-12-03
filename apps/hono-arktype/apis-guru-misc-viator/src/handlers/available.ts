import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const availableHandler = new Hono().post(
  '/available/products',
  sValidator('header', type({ 'accept-language': 'string' })),
  sValidator(
    'json',
    type({
      'currencyCode?': type('string').describe(
        "**currency** in which to display product pricing\n- default: `'USD'`\n",
      ),
      'endDate?': type('string').describe(
        '**end date** of the date range to search within (must be in the future)',
      ),
      'numAdults?': type('number.integer').describe(
        '**number of adult travelers** who wish to participate\n- default: `1`\n',
      ),
      'productCodes?': type('string[]').describe(
        '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
      ),
      'startDate?': type('string').describe(
        '**start date** of the date range to search within (must be in the future)',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
