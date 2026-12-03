import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { StopEdgePackagingJobRequestSchema } from '../components'

export const xAmzTargetSageMakerStopEdgePackagingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopEdgePackagingJob',
  describeRoute({
    operationId: 'StopEdgePackagingJob',
    description: 'Request to stop an edge packaging job.',
    responses: { '200': { description: 'Success' } },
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
      'x-amz-target': "'SageMaker.StopEdgePackagingJob'",
    }),
  ),
  validator('json', StopEdgePackagingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
