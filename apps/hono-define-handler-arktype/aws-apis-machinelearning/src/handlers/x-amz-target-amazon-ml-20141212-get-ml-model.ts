import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212GetMLModelHandler } from '../routes'

export const xAmzTargetAmazonMl20141212GetMlModelHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.GetMLModel',
  postXAmzTargetAmazonML20141212GetMLModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
