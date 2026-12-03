import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.StartEdgeDeploymentStage'),
    }),
  ),
  validator('json', StartEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
