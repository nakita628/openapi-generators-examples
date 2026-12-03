import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListProcessingJobsResponseSchema, ListProcessingJobsRequestSchema } from '../components'

export const xAmzTargetSageMakerListProcessingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListProcessingJobs',
  describeRoute({
    operationId: 'ListProcessingJobs',
    description: 'Lists processing jobs that satisfy various filters.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListProcessingJobsResponseSchema)),
          },
        },
      },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        MaxResults: Schema.optionalKey(Schema.String),
        NextToken: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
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
        'x-amz-target': Schema.Literal('SageMaker.ListProcessingJobs'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListProcessingJobsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
