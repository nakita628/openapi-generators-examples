import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InactiveEventDataStoreExceptionSchema,
  EventDataStoreNotFoundExceptionSchema,
  ChannelNotFoundExceptionSchema,
  UnsupportedOperationExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EventDataStoreARNInvalidExceptionSchema,
  InvalidParameterExceptionSchema,
  ChannelAlreadyExistsExceptionSchema,
  InvalidEventDataStoreCategoryExceptionSchema,
  ChannelARNInvalidExceptionSchema,
  UpdateChannelResponseSchema,
  UpdateChannelRequestSchema,
} from '../components'

export const xAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101UpdateChannelHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
    describeRoute({
      operationId: 'UpdateChannel',
      description: 'Updates a channel specified by a required channel ARN or UUID.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UpdateChannelResponseSchema)),
            },
          },
        },
        '480': {
          description: 'ChannelARNInvalidException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelARNInvalidExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ChannelNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ChannelNotFoundExceptionSchema)),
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
          description: 'OperationNotPermittedException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OperationNotPermittedExceptionSchema)),
            },
          },
        },
        '489': {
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
            'com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.UpdateChannel',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateChannelRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
