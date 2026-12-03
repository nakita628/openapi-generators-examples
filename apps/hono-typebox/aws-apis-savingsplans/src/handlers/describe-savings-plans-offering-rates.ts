import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  UUIDSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanTypeSchema,
  SavingsPlanProductTypeSchema,
  SavingsPlanRateServiceCodeSchema,
  SavingsPlanRateUsageTypeSchema,
  SavingsPlanRateOperationSchema,
  SavingsPlanOfferingRateFilterElementSchema,
} from '../components'

export const describeSavingsPlansOfferingRatesHandler = new Hono().post(
  '/DescribeSavingsPlansOfferingRates',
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
      savingsPlanOfferingIds: Type.Optional(
        Type.Array(UUIDSchema, { description: 'The IDs of the offerings.' }),
      ),
      savingsPlanPaymentOptions: Type.Optional(
        Type.Array(SavingsPlanPaymentOptionSchema, { description: 'The payment options.' }),
      ),
      savingsPlanTypes: Type.Optional(
        Type.Array(SavingsPlanTypeSchema, { description: 'The plan types.' }),
      ),
      products: Type.Optional(
        Type.Array(SavingsPlanProductTypeSchema, { description: 'The AWS products.' }),
      ),
      serviceCodes: Type.Optional(
        Type.Array(SavingsPlanRateServiceCodeSchema, { description: 'The services.' }),
      ),
      usageTypes: Type.Optional(
        Type.Array(SavingsPlanRateUsageTypeSchema, {
          description: 'The usage details of the line item in the billing report.',
        }),
      ),
      operations: Type.Optional(
        Type.Array(SavingsPlanRateOperationSchema, {
          description: 'The specific AWS operation for the line item in the billing report.',
        }),
      ),
      filters: Type.Optional(
        Type.Array(SavingsPlanOfferingRateFilterElementSchema, { description: 'The filters.' }),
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
