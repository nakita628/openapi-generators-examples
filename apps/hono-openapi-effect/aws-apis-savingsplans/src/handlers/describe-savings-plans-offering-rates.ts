import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeSavingsPlansOfferingRatesResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        savingsPlanOfferingIds: Schema.optionalKey(
          Schema.Array(UUIDSchema).annotate({ description: 'The IDs of the offerings.' }),
        ),
        savingsPlanPaymentOptions: Schema.optionalKey(
          Schema.Array(SavingsPlanPaymentOptionSchema).annotate({
            description: 'The payment options.',
          }),
        ),
        savingsPlanTypes: Schema.optionalKey(
          Schema.Array(SavingsPlanTypeSchema).annotate({ description: 'The plan types.' }),
        ),
        products: Schema.optionalKey(
          Schema.Array(SavingsPlanProductTypeSchema).annotate({ description: 'The AWS products.' }),
        ),
        serviceCodes: Schema.optionalKey(
          Schema.Array(SavingsPlanRateServiceCodeSchema).annotate({ description: 'The services.' }),
        ),
        usageTypes: Schema.optionalKey(
          Schema.Array(SavingsPlanRateUsageTypeSchema).annotate({
            description: 'The usage details of the line item in the billing report.',
          }),
        ),
        operations: Schema.optionalKey(
          Schema.Array(SavingsPlanRateOperationSchema).annotate({
            description: 'The specific AWS operation for the line item in the billing report.',
          }),
        ),
        filters: Schema.optionalKey(
          Schema.Array(SavingsPlanOfferingRateFilterElementSchema).annotate({
            description: 'The filters.',
          }),
        ),
        nextToken: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[A-Za-z0-9\/=\+]+$/),
            Schema.makeFilter((input) => [...input].length <= 1024, {
              expected: 'a string of at most 1024 characters',
            }),
          ).annotate({ description: 'The token for the next page of results.' }),
        ),
        maxResults: Schema.optionalKey(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(1000),
          ).annotate({
            description:
              'The maximum number of results to return with a single call. To retrieve additional results, make another call with the returned token value.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
