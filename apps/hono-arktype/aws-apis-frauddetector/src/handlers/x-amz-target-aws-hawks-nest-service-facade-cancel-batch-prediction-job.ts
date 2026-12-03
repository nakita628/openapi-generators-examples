import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CancelBatchPredictionJobRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeCancelBatchPredictionJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchPredictionJob',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.CancelBatchPredictionJob'",
    }),
  ),
  sValidator('json', CancelBatchPredictionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
