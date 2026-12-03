import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  StopEntitiesDetectionV2JobResponseSchema,
  StopEntitiesDetectionV2JobRequestSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030StopEntitiesDetectionV2JobHandler = new Hono().post(
  '/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
  describeRoute({
    operationId: 'StopEntitiesDetectionV2Job',
    description: 'Stops a medical entities detection job in progress.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(StopEntitiesDetectionV2JobResponseSchema)),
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
        description: 'ResourceNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
          },
        },
      },
      '482': {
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
        'x-amz-target': Schema.Literal('ComprehendMedical_20181030.StopEntitiesDetectionV2Job'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(StopEntitiesDetectionV2JobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
