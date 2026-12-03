import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribePipelineExecutionResponseSchema,
  DescribePipelineExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribePipelineExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipelineExecution',
  describeRoute({
    operationId: 'DescribePipelineExecution',
    description: 'Describes the details of a pipeline execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribePipelineExecutionResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DescribePipelineExecution'",
    }),
  ),
  validator('json', DescribePipelineExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
