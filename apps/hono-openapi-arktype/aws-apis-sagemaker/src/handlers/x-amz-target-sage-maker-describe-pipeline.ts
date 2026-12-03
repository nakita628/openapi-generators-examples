import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribePipelineResponseSchema,
  DescribePipelineRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribePipelineHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribePipeline',
  describeRoute({
    operationId: 'DescribePipeline',
    description: 'Describes the details of a pipeline.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribePipelineResponseSchema) } },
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
      'x-amz-target': "'SageMaker.DescribePipeline'",
    }),
  ),
  validator('json', DescribePipelineRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
