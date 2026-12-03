import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LimitExceededExceptionSchema,
  InvalidNextTokenExceptionSchema,
  BillExpirationExceptionSchema,
  DataUnavailableExceptionSchema,
  RequestChangedExceptionSchema,
  GetDimensionValuesResponseSchema,
  GetDimensionValuesRequestSchema,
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

export const xAmzTargetAwsInsightsIndexServiceGetDimensionValuesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
  describeRoute({
    operationId: 'GetDimensionValues',
    description:
      'Retrieves all available filter values for a specified filter over a period of time. You can search the dimension values for an arbitrary string. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(GetDimensionValuesResponseSchema)),
          },
        },
      },
      '480': {
        description: 'LimitExceededException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(LimitExceededExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'BillExpirationException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(BillExpirationExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'DataUnavailableException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(DataUnavailableExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'InvalidNextTokenException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidNextTokenExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'RequestChangedException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(RequestChangedExceptionSchema)),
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
        'x-amz-target': Type.Literal('AWSInsightsIndexService.GetDimensionValues'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(GetDimensionValuesRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
