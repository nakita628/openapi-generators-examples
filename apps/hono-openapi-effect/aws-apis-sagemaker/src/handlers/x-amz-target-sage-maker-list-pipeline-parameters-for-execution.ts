import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundSchema,
  ListPipelineParametersForExecutionResponseSchema,
  ListPipelineParametersForExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerListPipelineParametersForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListPipelineParametersForExecution',
  describeRoute({
    operationId: 'ListPipelineParametersForExecution',
    description: 'Gets a list of parameters for a pipeline execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(ListPipelineParametersForExecutionResponseSchema),
            ),
          },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundSchema)),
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
        'x-amz-target': Schema.Literal('SageMaker.ListPipelineParametersForExecution'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(ListPipelineParametersForExecutionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
