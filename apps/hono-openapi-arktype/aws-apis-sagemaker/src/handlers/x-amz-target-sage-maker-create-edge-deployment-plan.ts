import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceLimitExceededSchema,
  CreateEdgeDeploymentPlanResponseSchema,
  CreateEdgeDeploymentPlanRequestSchema,
} from '../components'

export const xAmzTargetSageMakerCreateEdgeDeploymentPlanHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentPlan',
  describeRoute({
    operationId: 'CreateEdgeDeploymentPlan',
    description:
      'Creates an edge deployment plan, consisting of multiple stages. Each stage may have a different deployment configuration and devices.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreateEdgeDeploymentPlanResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceLimitExceeded',
        content: { 'application/json': { schema: resolver(ResourceLimitExceededSchema) } },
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
      'x-amz-target': "'SageMaker.CreateEdgeDeploymentPlan'",
    }),
  ),
  validator('json', CreateEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
