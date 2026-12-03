import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceLimitExceededSchema, CreateEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
  describeRoute({
    operationId: 'CreateEdgeDeploymentStage',
    description: 'Creates a new stage in an existing edge deployment plan.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.CreateEdgeDeploymentStage'),
    }),
  ),
  validator('json', CreateEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
