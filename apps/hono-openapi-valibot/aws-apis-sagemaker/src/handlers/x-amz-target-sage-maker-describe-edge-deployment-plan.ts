import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.DescribeEdgeDeploymentPlan'),
    }),
  ),
  validator('json', DescribeEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
