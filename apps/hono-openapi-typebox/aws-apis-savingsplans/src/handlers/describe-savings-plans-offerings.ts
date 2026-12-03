import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const describeSavingsPlansOfferingsHandler = new Hono().post(
  '/DescribeSavingsPlansOfferings',
  describeRoute({
    operationId: 'DescribeSavingsPlansOfferings',
    description: 'Describes the specified Savings Plans offerings.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DescribeSavingsPlansOfferingsResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
        },
      },
      '481': {
        description: 'InternalServerException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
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
  ),
  validator(
    'json',
    toStandardSchemaV1(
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
        currencies: Type.Optional(
          Type.Array(CurrencyCodeSchema, { description: 'The currencies.' }),
        ),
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
  ),
  (c) => { throw new Error('Not implemented') },
)
