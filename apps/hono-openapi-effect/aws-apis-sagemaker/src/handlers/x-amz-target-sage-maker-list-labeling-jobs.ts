import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ListLabelingJobsResponseSchema, ListLabelingJobsRequestSchema } from '../components'

export const xAmzTargetSageMakerListLabelingJobsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListLabelingJobs',
  describeRoute({
    operationId: 'ListLabelingJobs',
    description: 'Gets a list of labeling jobs.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ListLabelingJobsResponseSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.ListLabelingJobs'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListLabelingJobsRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
