import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.CreateEdgeDeploymentPlan'),
    }),
  ),
  validator('json', CreateEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
