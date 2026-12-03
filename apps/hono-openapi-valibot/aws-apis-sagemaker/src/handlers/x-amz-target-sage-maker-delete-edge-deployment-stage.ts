import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeleteEdgeDeploymentStage'),
    }),
  ),
  validator('json', DeleteEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
