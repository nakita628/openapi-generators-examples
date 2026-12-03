import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  UUIDSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanTypeSchema,
  SavingsPlansDurationSchema,
  CurrencyCodeSchema,
  SavingsPlanDescriptionSchema,
  SavingsPlanServiceCodeSchema,
  SavingsPlanUsageTypeSchema,
  SavingsPlanOperationSchema,
  SavingsPlanOfferingFilterElementSchema,
} from '../components'

export const describeSavingsPlansOfferingsHandler = new Hono().post(
  '/DescribeSavingsPlansOfferings',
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
      offeringIds: Type.Optional(
        Type.Array(UUIDSchema, { description: 'The IDs of the offerings.' }),
      ),
      paymentOptions: Type.Optional(
        Type.Array(SavingsPlanPaymentOptionSchema, { description: 'The payment options.' }),
      ),
      productType: Type.Optional(
        Type.Union(
          [
            Type.Literal('EC2'),
            Type.Literal('Fargate'),
            Type.Literal('Lambda'),
            Type.Literal('SageMaker'),
          ],
          { description: 'The product type.' },
        ),
      ),
      planTypes: Type.Optional(
        Type.Array(SavingsPlanTypeSchema, { description: 'The plan type.' }),
      ),
      durations: Type.Optional(
        Type.Array(SavingsPlansDurationSchema, { description: 'The durations, in seconds.' }),
      ),
      currencies: Type.Optional(Type.Array(CurrencyCodeSchema, { description: 'The currencies.' })),
      descriptions: Type.Optional(
        Type.Array(SavingsPlanDescriptionSchema, { description: 'The descriptions.' }),
      ),
      serviceCodes: Type.Optional(
        Type.Array(SavingsPlanServiceCodeSchema, { description: 'The services.' }),
      ),
      usageTypes: Type.Optional(
        Type.Array(SavingsPlanUsageTypeSchema, {
          description: 'The usage details of the line item in the billing report.',
        }),
      ),
      operations: Type.Optional(
        Type.Array(SavingsPlanOperationSchema, {
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
      ),
      filters: Type.Optional(
        Type.Array(SavingsPlanOfferingFilterElementSchema, { description: 'The filters.' }),
      ),
      nextToken: Type.Optional(
        Type.String({
          pattern: '^[A-Za-z0-9/=\\+]+$',
          maxLength: 1024,
          description: 'The token for the next page of results.',
        }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 0,
          maximum: 1000,
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
