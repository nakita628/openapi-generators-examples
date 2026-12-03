import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CurrencyCodeValuesSchema } from '../components'

export const actionCreateReservedInstancesListingHandler = new Hono()
  .get(
    '/#Action=CreateReservedInstancesListing',
    sValidator(
      'query',
      type({
        ClientToken: 'string',
        InstanceCount: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        PriceSchedules: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type({
                'CurrencyCode?': type(CurrencyCodeValuesSchema).and(
                  type('unknown').describe(
                    'The currency for transacting the Reserved Instance resale. At this time, the only supported currency is <code>USD</code>.',
                  ),
                ),
                'Price?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                      ? Number(data)
                      : Number.NaN
                    return Number.isFinite(value) ? value : ctx.error('a number')
                  }),
                ).and(type('unknown').describe('The fixed price for the term.')),
                'Term?': type(
                  type('string').pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  }),
                ).and(
                  type('unknown').describe(
                    'The number of months remaining in the reservation. For example, 2 is the second to the last month before the capacity reservation expires.',
                  ),
                ),
              }).describe('Describes the price for a Reserved Instance.'),
            ).and('unknown'),
          ).array(),
        ),
        ReservedInstancesId: 'string',
        Action: "'CreateReservedInstancesListing'",
        Version: "'2016-11-15'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateReservedInstancesListing',
    sValidator(
      'query',
      type({ Action: "'CreateReservedInstancesListing'", Version: "'2016-11-15'" }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
