import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceInUseSchema, DeleteEdgeDeploymentPlanRequestSchema } from '../components'

export const xAmzTargetSageMakerDeleteEdgeDeploymentPlanHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DeleteEdgeDeploymentPlan',
  describeRoute({
    operationId: 'DeleteEdgeDeploymentPlan',
    description:
      'Deletes an edge deployment plan if (and only if) all the stages in the plan are inactive or there are no stages in the plan.',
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
      'x-amz-target': z.literal('SageMaker.DeleteEdgeDeploymentPlan'),
    }),
  ),
  validator('json', DeleteEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
