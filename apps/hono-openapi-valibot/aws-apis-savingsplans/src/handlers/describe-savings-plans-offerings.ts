import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        offeringIds: v.pipe(v.array(UUIDSchema), v.description('The IDs of the offerings.')),
        paymentOptions: v.pipe(
          v.array(SavingsPlanPaymentOptionSchema),
          v.description('The payment options.'),
        ),
        productType: v.pipe(
          v.picklist(['EC2', 'Fargate', 'Lambda', 'SageMaker']),
          v.description('The product type.'),
        ),
        planTypes: v.pipe(v.array(SavingsPlanTypeSchema), v.description('The plan type.')),
        durations: v.pipe(
          v.array(SavingsPlansDurationSchema),
          v.description('The durations, in seconds.'),
        ),
        currencies: v.pipe(v.array(CurrencyCodeSchema), v.description('The currencies.')),
        descriptions: v.pipe(
          v.array(SavingsPlanDescriptionSchema),
          v.description('The descriptions.'),
        ),
        serviceCodes: v.pipe(v.array(SavingsPlanServiceCodeSchema), v.description('The services.')),
        usageTypes: v.pipe(
          v.array(SavingsPlanUsageTypeSchema),
          v.description('The usage details of the line item in the billing report.'),
        ),
        operations: v.pipe(
          v.array(SavingsPlanOperationSchema),
          v.description('The specific AWS operation for the line item in the billing report.'),
        ),
        filters: v.pipe(
          v.array(SavingsPlanOfferingFilterElementSchema),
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
