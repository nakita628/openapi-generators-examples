import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ValidationExceptionSchema,
  InternalServerExceptionSchema,
  UUIDSchema,
  SavingsPlanPaymentOptionSchema,
  SavingsPlanTypeSchema,
  DescribeSavingsPlansOfferingsResponseSchema,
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
  describeRoute({
    operationId: 'DescribeSavingsPlansOfferings',
    description: 'Describes the specified Savings Plans offerings.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeSavingsPlansOfferingsResponseSchema) },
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
      offeringIds: z
        .array(UUIDSchema)
        .meta({ description: 'The IDs of the offerings.' })
        .exactOptional(),
      paymentOptions: z
        .array(SavingsPlanPaymentOptionSchema)
        .meta({ description: 'The payment options.' })
        .exactOptional(),
      productType: z
        .enum(['EC2', 'Fargate', 'Lambda', 'SageMaker'])
        .meta({ description: 'The product type.' })
        .exactOptional(),
      planTypes: z
        .array(SavingsPlanTypeSchema)
        .meta({ description: 'The plan type.' })
        .exactOptional(),
      durations: z
        .array(SavingsPlansDurationSchema)
        .meta({ description: 'The durations, in seconds.' })
        .exactOptional(),
      currencies: z
        .array(CurrencyCodeSchema)
        .meta({ description: 'The currencies.' })
        .exactOptional(),
      descriptions: z
        .array(SavingsPlanDescriptionSchema)
        .meta({ description: 'The descriptions.' })
        .exactOptional(),
      serviceCodes: z
        .array(SavingsPlanServiceCodeSchema)
        .meta({ description: 'The services.' })
        .exactOptional(),
      usageTypes: z
        .array(SavingsPlanUsageTypeSchema)
        .meta({ description: 'The usage details of the line item in the billing report.' })
        .exactOptional(),
      operations: z
        .array(SavingsPlanOperationSchema)
        .meta({
          description: 'The specific AWS operation for the line item in the billing report.',
        })
        .exactOptional(),
      filters: z
        .array(SavingsPlanOfferingFilterElementSchema)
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
