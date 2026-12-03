import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212GetBatchPredictionHandler } from '../routes'

export const xAmzTargetAmazonMl20141212GetBatchPredictionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.GetBatchPrediction',
  postXAmzTargetAmazonML20141212GetBatchPredictionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
