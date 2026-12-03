import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212PredictHandler } from '../routes'

export const xAmzTargetAmazonMl20141212PredictHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.Predict',
  postXAmzTargetAmazonML20141212PredictHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
