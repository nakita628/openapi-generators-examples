import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const availableHandler = new Hono().post(
  '/available/products',
  sValidator(
    'header',
    v.object({ 'accept-language': v.pipe(v.string(), v.metadata({ examples: ['en-US'] })) }),
  ),
  sValidator(
    'json',
    v.partial(
      v.object({
        currencyCode: v.pipe(
          v.string(),
          v.description("**currency** in which to display product pricing\n- default: `'USD'`\n"),
        ),
        endDate: v.pipe(
          v.string(),
          v.description('**end date** of the date range to search within (must be in the future)'),
        ),
        numAdults: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('**number of adult travelers** who wish to participate\n- default: `1`\n'),
        ),
        productCodes: v.pipe(
          v.array(v.string()),
          v.description(
            '**array of unique alphanumeric product identifiers** specifying which products to find the availability of\n- maximum: `50`\n',
          ),
          v.metadata({ examples: [['5010SYDNEY', '2280SUN', '9169P50']] }),
        ),
        startDate: v.pipe(
          v.string(),
          v.description(
            '**start date** of the date range to search within (must be in the future)',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
