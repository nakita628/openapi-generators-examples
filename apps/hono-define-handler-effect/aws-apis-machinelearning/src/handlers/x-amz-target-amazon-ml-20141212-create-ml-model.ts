import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212CreateMLModelHandler } from '../routes'

export const xAmzTargetAmazonMl20141212CreateMlModelHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateMLModel',
  postXAmzTargetAmazonML20141212CreateMLModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
