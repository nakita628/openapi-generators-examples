import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundSchema,
  DescribeEdgeDeploymentPlanResponseSchema,
  DescribeEdgeDeploymentPlanRequestSchema,
} from '../components'

export const xAmzTargetSageMakerDescribeEdgeDeploymentPlanHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.DescribeEdgeDeploymentPlan',
  describeRoute({
    operationId: 'DescribeEdgeDeploymentPlan',
    description: 'Describes an edge deployment plan with deployment status per stage.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeEdgeDeploymentPlanResponseSchema) },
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
      'x-amz-target': "'SageMaker.DescribeEdgeDeploymentPlan'",
    }),
  ),
  validator('json', DescribeEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
