import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.CreateEdgeDeploymentPlan'),
    }),
  ),
  validator('json', CreateEdgeDeploymentPlanRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
