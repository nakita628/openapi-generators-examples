import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212UpdateBatchPredictionHandler } from '../routes'

export const xAmzTargetAmazonMl20141212UpdateBatchPredictionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.UpdateBatchPrediction',
  postXAmzTargetAmazonML20141212UpdateBatchPredictionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
