import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CurrencyCodeValuesSchema } from '../components'

export const actionCreateReservedInstancesListingHandler = new Hono()
  .get(
    '/#Action=CreateReservedInstancesListing',
    sValidator(
      'query',
      v.object({
        ClientToken: v.string(),
        InstanceCount: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        PriceSchedules: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.intersect([
              v.pipe(
                v.partial(
                  v.object({
                    CurrencyCode: v.intersect([
                      CurrencyCodeValuesSchema,
                      v.pipe(
                        v.any(),
                        v.description(
                          'The currency for transacting the Reserved Instance resale. At this time, the only supported currency is <code>USD</code>.',
                        ),
                      ),
                    ]),
                    Price: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        v.metadata({ type: 'number' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.finite(),
                      ),
                      v.pipe(v.any(), v.description('The fixed price for the term.')),
                    ]),
                    Term: v.intersect([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer' }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                      ),
                      v.pipe(
                        v.any(),
                        v.description(
                          'The number of months remaining in the reservation. For example, 2 is the second to the last month before the capacity reservation expires.',
                        ),
                      ),
                    ]),
                  }),
                ),
                v.description('Describes the price for a Reserved Instance.'),
              ),
              v.any(),
            ]),
          ),
        ),
        ReservedInstancesId: v.string(),
        Action: v.literal('CreateReservedInstancesListing'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateReservedInstancesListing',
    sValidator(
      'query',
      v.object({
        Action: v.literal('CreateReservedInstancesListing'),
        Version: v.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
