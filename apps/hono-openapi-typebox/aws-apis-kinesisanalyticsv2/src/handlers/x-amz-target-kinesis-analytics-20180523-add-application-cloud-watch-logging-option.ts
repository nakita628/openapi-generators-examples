import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AddApplicationCloudWatchLoggingOptionResponseSchema,
  AddApplicationCloudWatchLoggingOptionRequestSchema,
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  InvalidArgumentExceptionSchema,
  ConcurrentModificationExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidApplicationConfigurationExceptionSchema,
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

export const xAmzTargetKinesisAnalytics20180523AddApplicationCloudWatchLoggingOptionHandler =
  new Hono().post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption',
    describeRoute({
      operationId: 'AddApplicationCloudWatchLoggingOption',
      description:
        'Adds an Amazon CloudWatch log stream to monitor application configuration errors.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(AddApplicationCloudWatchLoggingOptionResponseSchema),
              ),
            },
          },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceInUseException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceInUseExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'InvalidArgumentException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidArgumentExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ConcurrentModificationExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'InvalidRequestException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidRequestExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidApplicationConfigurationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidApplicationConfigurationExceptionSchema)),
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
          'x-amz-target': Type.Literal(
            'KinesisAnalytics_20180523.AddApplicationCloudWatchLoggingOption',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AddApplicationCloudWatchLoggingOptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
