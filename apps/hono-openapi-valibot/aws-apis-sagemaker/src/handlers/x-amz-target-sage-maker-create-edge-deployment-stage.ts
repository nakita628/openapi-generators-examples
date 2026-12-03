import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceLimitExceededSchema, CreateEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerCreateEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.CreateEdgeDeploymentStage',
  describeRoute({
    operationId: 'CreateEdgeDeploymentStage',
    description: 'Creates a new stage in an existing edge deployment plan.',
    responses: {
      '200': { description: 'Success' },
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
      'x-amz-target': v.literal('SageMaker.CreateEdgeDeploymentStage'),
    }),
  ),
  validator('json', CreateEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
