import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import { StartEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerStartEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StartEdgeDeploymentStage',
  describeRoute({
    operationId: 'StartEdgeDeploymentStage',
    description: 'Starts a stage in an edge deployment plan.',
    responses: { '200': { description: 'Success' } },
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
      'x-amz-target': v.literal('SageMaker.StartEdgeDeploymentStage'),
    }),
  ),
  validator('json', StartEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
