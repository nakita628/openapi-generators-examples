import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212CreateBatchPredictionHandler } from '../routes'

export const xAmzTargetAmazonMl20141212CreateBatchPredictionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateBatchPrediction',
  postXAmzTargetAmazonML20141212CreateBatchPredictionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
