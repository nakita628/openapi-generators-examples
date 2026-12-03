import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  DescribeSavingsPlansOfferingRatesResponseSchema,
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
  describeRoute({
    operationId: 'DescribeSavingsPlansOfferingRates',
    description: 'Describes the specified Savings Plans offering rates.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeSavingsPlansOfferingRatesResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    z.object({
      savingsPlanOfferingIds: z
        .array(UUIDSchema)
        .meta({ description: 'The IDs of the offerings.' })
        .exactOptional(),
      savingsPlanPaymentOptions: z
        .array(SavingsPlanPaymentOptionSchema)
        .meta({ description: 'The payment options.' })
        .exactOptional(),
      savingsPlanTypes: z
        .array(SavingsPlanTypeSchema)
        .meta({ description: 'The plan types.' })
        .exactOptional(),
      products: z
        .array(SavingsPlanProductTypeSchema)
        .meta({ description: 'The AWS products.' })
        .exactOptional(),
      serviceCodes: z
        .array(SavingsPlanRateServiceCodeSchema)
        .meta({ description: 'The services.' })
        .exactOptional(),
      usageTypes: z
        .array(SavingsPlanRateUsageTypeSchema)
        .meta({ description: 'The usage details of the line item in the billing report.' })
        .exactOptional(),
      operations: z
        .array(SavingsPlanRateOperationSchema)
        .meta({
          description: 'The specific AWS operation for the line item in the billing report.',
        })
        .exactOptional(),
      filters: z
        .array(SavingsPlanOfferingRateFilterElementSchema)
        .meta({ description: 'The filters.' })
        .exactOptional(),
      nextToken: z
        .string()
        .regex(/^[A-Za-z0-9\/=\+]+$/)
        .max(1024)
        .meta({ description: 'The token for the next page of results.' })
        .exactOptional(),
      maxResults: z
        .int()
        .min(0)
        .max(1000)
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
