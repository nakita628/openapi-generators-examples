import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.DescribeEdgeDeploymentPlan'),
    }),
  ),
  validator('json', DescribeEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
