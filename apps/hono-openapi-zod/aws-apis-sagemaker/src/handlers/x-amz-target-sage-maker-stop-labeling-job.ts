import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceNotFoundSchema, StopLabelingJobRequestSchema } from '../components'

export const xAmzTargetSageMakerStopLabelingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopLabelingJob',
  describeRoute({
    operationId: 'StopLabelingJob',
    description:
      'Stops a running labeling job. A job that is stopped cannot be restarted. Any results obtained before the job is stopped are placed in the Amazon S3 output bucket.',
    responses: {
      '200': { description: 'Success' },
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
      'x-amz-target': z.literal('SageMaker.StopLabelingJob'),
    }),
  ),
  validator('json', StopLabelingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
