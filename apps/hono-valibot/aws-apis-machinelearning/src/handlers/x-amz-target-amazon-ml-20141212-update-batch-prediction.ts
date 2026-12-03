import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateBatchPredictionInputSchema } from '../components'

export const xAmzTargetAmazonMl20141212UpdateBatchPredictionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AmazonML_20141212.UpdateBatchPrediction'),
    }),
  ),
  sValidator('json', UpdateBatchPredictionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
