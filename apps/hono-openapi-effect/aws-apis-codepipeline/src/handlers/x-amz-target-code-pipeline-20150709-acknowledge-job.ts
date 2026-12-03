import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AcknowledgeJobOutputSchema,
  AcknowledgeJobInputSchema,
  ValidationExceptionSchema,
  InvalidNonceExceptionSchema,
  JobNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetCodePipeline20150709AcknowledgeJobHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.AcknowledgeJob',
  describeRoute({
    operationId: 'AcknowledgeJob',
    description:
      'Returns information about a specified job and whether that job has been received by the job worker. Used for custom actions only.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AcknowledgeJobOutputSchema)),
          },
        },
      },
      '480': {
        description: 'ValidationException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ValidationExceptionSchema)),
          },
        },
      },
      '481': {
        description: 'InvalidNonceException',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(InvalidNonceExceptionSchema)),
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
        'x-amz-target': Schema.Literal('CodePipeline_20150709.AcknowledgeJob'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(AcknowledgeJobInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
