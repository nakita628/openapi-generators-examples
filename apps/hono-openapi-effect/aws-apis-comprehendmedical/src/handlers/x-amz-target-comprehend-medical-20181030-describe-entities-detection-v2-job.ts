import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  DescribeEntitiesDetectionV2JobResponseSchema,
  DescribeEntitiesDetectionV2JobRequestSchema,
  InvalidRequestExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
} from '../components'

export const xAmzTargetComprehendMedical20181030DescribeEntitiesDetectionV2JobHandler =
  new Hono().post(
    '/#X-Amz-Target=ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
    describeRoute({
      operationId: 'DescribeEntitiesDetectionV2Job',
      description:
        'Gets the properties associated with a medical entities detection job. Use this operation to get the status of a detection job.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DescribeEntitiesDetectionV2JobResponseSchema),
              ),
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
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '483': {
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
          'x-amz-target': Schema.Literal(
            'ComprehendMedical_20181030.DescribeEntitiesDetectionV2Job',
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(DescribeEntitiesDetectionV2JobRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
