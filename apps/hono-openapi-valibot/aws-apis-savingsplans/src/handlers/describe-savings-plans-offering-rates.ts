import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'json',
    v.partial(
      v.object({
        savingsPlanOfferingIds: v.pipe(
          v.array(UUIDSchema),
          v.description('The IDs of the offerings.'),
        ),
        savingsPlanPaymentOptions: v.pipe(
          v.array(SavingsPlanPaymentOptionSchema),
          v.description('The payment options.'),
        ),
        savingsPlanTypes: v.pipe(v.array(SavingsPlanTypeSchema), v.description('The plan types.')),
        products: v.pipe(v.array(SavingsPlanProductTypeSchema), v.description('The AWS products.')),
        serviceCodes: v.pipe(
          v.array(SavingsPlanRateServiceCodeSchema),
          v.description('The services.'),
        ),
        usageTypes: v.pipe(
          v.array(SavingsPlanRateUsageTypeSchema),
          v.description('The usage details of the line item in the billing report.'),
        ),
        operations: v.pipe(
          v.array(SavingsPlanRateOperationSchema),
          v.description('The specific AWS operation for the line item in the billing report.'),
        ),
        filters: v.pipe(
          v.array(SavingsPlanOfferingRateFilterElementSchema),
          v.description('The filters.'),
        ),
        nextToken: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Za-z0-9\/=\+]+$/), v.maxCodePoints(1024)),
          v.description('The token for the next page of results.'),
        ),
        maxResults: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(1000)),
          v.description(
            'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
