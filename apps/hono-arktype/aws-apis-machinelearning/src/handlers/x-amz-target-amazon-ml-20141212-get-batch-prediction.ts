import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetBatchPredictionInputSchema } from '../components'

export const xAmzTargetAmazonMl20141212GetBatchPredictionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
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
      'x-amz-target': "'AmazonML_20141212.GetBatchPrediction'",
    }),
  ),
  sValidator('json', GetBatchPredictionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
