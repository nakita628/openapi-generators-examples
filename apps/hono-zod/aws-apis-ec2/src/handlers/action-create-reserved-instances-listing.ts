import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CurrencyCodeValuesSchema } from '../components'

export const actionCreateReservedInstancesListingHandler = new Hono()
  .get(
    '/#Action=CreateReservedInstancesListing',
    sValidator(
      'query',
      z.object({
        ClientToken: z.string(),
        InstanceCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        PriceSchedules: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.intersection(
              z
                .object({
                  CurrencyCode: z
                    .intersection(
                      CurrencyCodeValuesSchema,
                      z
                        .any()
                        .meta({
                          description:
                            'The currency for transacting the Reserved Instance resale. At this time, the only supported currency is <code>USD</code>.',
                        }),
                    )
                    .exactOptional(),
                  Price: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      ),
                      z.any().meta({ description: 'The fixed price for the term.' }),
                    )
                    .exactOptional(),
                  Term: z
                    .intersection(
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int(),
                      ),
                      z
                        .any()
                        .meta({
                          description:
                            'The number of months remaining in the reservation. For example, 2 is the second to the last month before the capacity reservation expires.',
                        }),
                    )
                    .exactOptional(),
                })
                .meta({ description: 'Describes the price for a Reserved Instance.' }),
              z.any(),
            ),
          ),
        ),
        ReservedInstancesId: z.string(),
        Action: z.literal('CreateReservedInstancesListing'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateReservedInstancesListing',
    sValidator(
      'query',
      z.object({
        Action: z.literal('CreateReservedInstancesListing'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
