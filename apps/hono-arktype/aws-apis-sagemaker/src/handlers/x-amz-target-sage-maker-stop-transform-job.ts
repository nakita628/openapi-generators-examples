import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { StopTransformJobRequestSchema } from '../components'

export const xAmzTargetSageMakerStopTransformJobHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.StopTransformJob',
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
      'x-amz-target': "'SageMaker.StopTransformJob'",
    }),
  ),
  sValidator('json', StopTransformJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
