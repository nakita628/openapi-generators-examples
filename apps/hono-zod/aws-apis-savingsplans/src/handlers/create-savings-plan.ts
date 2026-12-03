import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TagValueSchema } from '../components'

export const createSavingsPlanHandler = new Hono().post(
  '/CreateSavingsPlan',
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
  sValidator(
    'json',
    z.object({
      savingsPlanOfferingId: z.string().meta({ description: 'The ID of the offering.' }),
      commitment: z
        .string()
        .meta({
          description:
            'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
        }),
      upfrontPaymentAmount: z
        .string()
        .meta({
          description:
            'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
        })
        .exactOptional(),
      purchaseTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
        })
        .exactOptional(),
      clientToken: z
        .string()
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({ description: 'One or more tags.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
