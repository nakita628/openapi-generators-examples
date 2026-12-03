import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import { StopEdgeDeploymentStageRequestSchema } from '../components'

export const xAmzTargetSageMakerStopEdgeDeploymentStageHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopEdgeDeploymentStage',
  describeRoute({
    operationId: 'StopEdgeDeploymentStage',
    description: 'Stops a stage in an edge deployment plan.',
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
      'x-amz-target': z.literal('SageMaker.StopEdgeDeploymentStage'),
    }),
  ),
  validator('json', StopEdgeDeploymentStageRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
