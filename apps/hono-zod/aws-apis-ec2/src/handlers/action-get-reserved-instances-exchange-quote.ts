import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ReservationIdSchema, ReservedInstancesOfferingIdSchema } from '../components'

export const actionGetReservedInstancesExchangeQuoteHandler = new Hono()
  .get(
    '/#Action=GetReservedInstancesExchangeQuote',
    sValidator(
      'query',
      z.object({
        DryRun: z.stringbool().exactOptional(),
        ReservedInstanceId: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(ReservationIdSchema, z.any())),
        ),
        TargetConfiguration: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    InstanceCount: z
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
                              'The number of instances the Convertible Reserved Instance offering can be applied to. This parameter is reserved and cannot be specified in a request',
                          }),
                      )
                      .exactOptional(),
                    OfferingId: z.intersection(
                      ReservedInstancesOfferingIdSchema,
                      z
                        .any()
                        .meta({ description: 'The Convertible Reserved Instance offering ID.' }),
                    ),
                  })
                  .meta({ description: 'Details about the target configuration.' }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        Action: z.literal('GetReservedInstancesExchangeQuote'),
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
    '/#Action=GetReservedInstancesExchangeQuote',
    sValidator(
      'query',
      z.object({
        Action: z.literal('GetReservedInstancesExchangeQuote'),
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
