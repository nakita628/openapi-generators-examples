import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagValueSchema } from '../components'

export const createSavingsPlanHandler = new Hono().post(
  '/CreateSavingsPlan',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      savingsPlanOfferingId: Type.String({ description: 'The ID of the offering.' }),
      commitment: Type.String({
        description:
          'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
      }),
      upfrontPaymentAmount: Type.Optional(
        Type.String({
          description:
            'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
        }),
      ),
      purchaseTime: Type.Optional(
        Type.String({
          format: 'date-time',
          description:
            'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
        }),
      ),
      clientToken: Type.Optional(
        Type.String({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        }),
      ),
      tags: Type.Optional(
        Type.Record(Type.String(), TagValueSchema, { description: 'One or more tags.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
