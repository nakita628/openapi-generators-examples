import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CurrencyCodeValuesSchema } from '../components'

export const actionPurchaseReservedInstancesOfferingHandler = new Hono()
  .get(
    '/#Action=PurchaseReservedInstancesOffering',
    sValidator(
      'query',
      z.object({
        InstanceCount: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        ReservedInstancesOfferingId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        LimitPrice: z
          .object({
            Amount: z
              .intersection(
                z.preprocess(
                  (val) =>
                    typeof val === 'string' &&
                    /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                      ? Number(val)
                      : val,
                  z.number(),
                ),
                z
                  .any()
                  .meta({
                    description:
                      'Used for Reserved Instance Marketplace offerings. Specifies the limit price on the total order (instanceCount * price).',
                  }),
              )
              .exactOptional(),
            CurrencyCode: z
              .intersection(
                CurrencyCodeValuesSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The currency in which the <code>limitPrice</code> amount is specified. At this time, the only supported currency is <code>USD</code>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Describes the limit price of a Reserved Instance offering.' })
          .exactOptional(),
        PurchaseTime: z.iso.datetime({ offset: true }).exactOptional(),
        Action: z.literal('PurchaseReservedInstancesOffering'),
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
    '/#Action=PurchaseReservedInstancesOffering',
    sValidator(
      'query',
      z.object({
        Action: z.literal('PurchaseReservedInstancesOffering'),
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
