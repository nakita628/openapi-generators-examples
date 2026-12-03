import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  TagsLimitExceededExceptionSchema,
  InvalidTagParameterExceptionSchema,
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  CreateChannelResponseSchema,
  CreateChannelRequestSchema,
  ChannelMaxLimitExceededExceptionSchema,
  InvalidSourceExceptionSchema,
  ChannelAlreadyExistsExceptionSchema,
  InvalidEventDataStoreCategoryExceptionSchema,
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

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101CreateChannelHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateChannel',
    describeRoute({
      operationId: 'CreateChannel',
      description:
        'Creates a channel for CloudTrail to ingest events from a partner or external source. After you create a channel, a CloudTrail Lake event data store can log events from the partner or source that you specify.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateChannelResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ChannelMaxLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChannelMaxLimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidSourceException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidSourceExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ChannelAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ChannelAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventDataStoreARNInvalidExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventDataStoreNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidEventDataStoreCategoryException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidEventDataStoreCategoryExceptionSchema)),
            },
          },
        },
        '486': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InactiveEventDataStoreExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidTagParameterException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InvalidTagParameterExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'TagsLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TagsLimitExceededExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateChannel',
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
