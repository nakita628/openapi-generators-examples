import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ListModelCardExportJobsResponseSchema,
  ListModelCardExportJobsRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListModelCardExportJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListModelCardExportJobs',
  describeRoute({
    operationId: 'ListModelCardExportJobs',
    description: 'List the export jobs for the Amazon SageMaker Model Card.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListModelCardExportJobsResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.ListModelCardExportJobs'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListModelCardExportJobsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
