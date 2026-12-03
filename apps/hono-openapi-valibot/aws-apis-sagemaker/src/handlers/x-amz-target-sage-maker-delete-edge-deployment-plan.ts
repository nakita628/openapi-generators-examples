import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DeleteEdgeDeploymentPlan'),
    }),
  ),
  validator('json', DeleteEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
