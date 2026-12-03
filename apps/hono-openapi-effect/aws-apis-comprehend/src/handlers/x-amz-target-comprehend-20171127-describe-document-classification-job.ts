import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  DescribeDocumentClassificationJobResponseSchema,
  DescribeDocumentClassificationJobRequestSchema,
  JobNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetComprehend20171127DescribeDocumentClassificationJobHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.DescribeDocumentClassificationJob',
  describeRoute({
    operationId: 'DescribeDocumentClassificationJob',
    description:
      'Gets the properties associated with a document classification job. Use this operation to get the status of a classification job.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(DescribeDocumentClassificationJobResponseSchema),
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
        description: 'JobNotFoundException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(JobNotFoundExceptionSchema)),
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
        'x-amz-target': Schema.Literal('Comprehend_20171127.DescribeDocumentClassificationJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(DescribeDocumentClassificationJobRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
