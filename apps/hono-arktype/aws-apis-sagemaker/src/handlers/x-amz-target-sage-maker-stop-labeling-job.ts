import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopLabelingJobRequestSchema } from '../components'

export const xAmzTargetSageMakerStopLabelingJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopLabelingJob',
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.StopLabelingJob'",
    }),
  ),
  sValidator('json', StopLabelingJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
