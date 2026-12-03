import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  ResourceInUseExceptionSchema,
  TooManyTagsExceptionSchema,
  TooManyRequestsExceptionSchema,
  KmsKeyValidationExceptionSchema,
  StartPiiEntitiesDetectionJobResponseSchema,
  StartPiiEntitiesDetectionJobRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127StartPiiEntitiesDetectionJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.StartPiiEntitiesDetectionJob',
  describeRoute({
    operationId: 'StartPiiEntitiesDetectionJob',
    description: 'Starts an asynchronous PII entity detection job for a collection of documents.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StartPiiEntitiesDetectionJobResponseSchema)),
          },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidRequestExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyRequestsExceptionSchema)),
          },
        },
      },
      '482': {
        description: 'KmsKeyValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KmsKeyValidationExceptionSchema)),
          },
        },
      },
      '483': {
        description: 'TooManyTagsException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(TooManyTagsExceptionSchema)),
          },
        },
      },
      '484': {
        description: 'ResourceInUseException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceInUseExceptionSchema)),
          },
        },
      },
      '485': {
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
        'x-amz-target': Schema.Literal('Comprehend_20171127.StartPiiEntitiesDetectionJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StartPiiEntitiesDetectionJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
