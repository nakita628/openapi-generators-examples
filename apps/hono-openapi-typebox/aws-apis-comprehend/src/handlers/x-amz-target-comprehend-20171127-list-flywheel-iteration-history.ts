import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidFilterExceptionSchema,
  ListFlywheelIterationHistoryResponseSchema,
  ListFlywheelIterationHistoryRequestSchema,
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

export const xAmzTargetComprehend20171127ListFlywheelIterationHistoryHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.ListFlywheelIterationHistory',
  describeRoute({
    operationId: 'ListFlywheelIterationHistory',
    description:
      'Information about the history of a flywheel iteration. For more information about flywheels, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/flywheels-about.html"> Flywheel overview</a> in the <i>Amazon Comprehend Developer Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ListFlywheelIterationHistoryResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'InvalidFilterException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(InvalidFilterExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '484': {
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
    'query',
    toStandardSchemaV1(
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
  ),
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
        'x-amz-target': Type.Literal('Comprehend_20171127.ListFlywheelIterationHistory'),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(ListFlywheelIterationHistoryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
