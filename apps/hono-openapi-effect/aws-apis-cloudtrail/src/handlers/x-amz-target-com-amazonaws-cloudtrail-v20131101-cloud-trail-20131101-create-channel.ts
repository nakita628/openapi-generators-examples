import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
              schema: resolver(Schema.toStandardSchemaV1(CreateChannelResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ChannelMaxLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelMaxLimitExceededExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'InvalidSourceException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidSourceExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ChannelAlreadyExistsException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelAlreadyExistsExceptionSchema)),
            },
          },
        },
        '483': {
          description: 'EventDataStoreARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventDataStoreARNInvalidExceptionSchema)),
            },
          },
        },
        '484': {
          description: 'EventDataStoreNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(EventDataStoreNotFoundExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'InvalidEventDataStoreCategoryException',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InvalidEventDataStoreCategoryExceptionSchema),
              ),
            },
          },
        },
        '486': {
          description: 'InactiveEventDataStoreException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InactiveEventDataStoreExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'InvalidParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidParameterExceptionSchema)),
            },
          },
        },
        '488': {
          description: 'InvalidTagParameterException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InvalidTagParameterExceptionSchema)),
            },
          },
        },
        '489': {
          description: 'TagsLimitExceededException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(TagsLimitExceededExceptionSchema)),
            },
          },
        },
        '490': {
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '491': {
          description: 'UnsupportedOperationException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UnsupportedOperationExceptionSchema)),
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
          'x-amz-target': Schema.Literal(
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.CreateChannel',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
