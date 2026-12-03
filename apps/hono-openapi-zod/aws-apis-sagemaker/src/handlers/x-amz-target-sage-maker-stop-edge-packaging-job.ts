import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.StopEdgePackagingJob'),
    }),
  ),
  validator('json', StopEdgePackagingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
