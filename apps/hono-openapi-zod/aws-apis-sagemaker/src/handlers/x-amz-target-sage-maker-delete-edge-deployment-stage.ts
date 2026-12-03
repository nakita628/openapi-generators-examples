import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceInUseSchema, DeleteEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentStage',
  describeRoute({
    operationId: 'DeleteEdgeDeploymentStage',
    description:
      'Delete a stage in an edge deployment plan if (and only if) the stage is inactive.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceInUse',
        content: { 'application/json': { schema: resolver(ResourceInUseSchema) } },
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
      'x-amz-target': z.literal('SageMaker.DeleteEdgeDeploymentStage'),
    }),
  ),
  validator('json', DeleteEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
