import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.DeleteEdgeDeploymentPlan'",
    }),
  ),
  validator('json', DeleteEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
