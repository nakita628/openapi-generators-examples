import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteBatchPredictionJobRequestSchema } from '../components'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteBatchPredictionJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchPredictionJob',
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
      'x-amz-target': "'AWSHawksNestServiceFacade.DeleteBatchPredictionJob'",
    }),
  ),
  sValidator('json', DeleteBatchPredictionJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
