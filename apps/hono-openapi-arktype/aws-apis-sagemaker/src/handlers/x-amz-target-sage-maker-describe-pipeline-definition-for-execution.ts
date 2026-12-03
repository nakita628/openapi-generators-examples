import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribePipelineDefinitionForExecutionResponseSchema,
  DescribePipelineDefinitionForExecutionRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribePipelineDefinitionForExecutionHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipelineDefinitionForExecution',
  describeRoute({
    operationId: 'DescribePipelineDefinitionForExecution',
    description: "Describes the details of an execution's pipeline definition.",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(DescribePipelineDefinitionForExecutionResponseSchema),
          },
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
      'x-amz-target': "'SageMaker.DescribePipelineDefinitionForExecution'",
    }),
  ),
  validator('json', DescribePipelineDefinitionForExecutionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
