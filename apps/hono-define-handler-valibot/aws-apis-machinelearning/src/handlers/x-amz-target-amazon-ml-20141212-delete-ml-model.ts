import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DeleteMLModelHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DeleteMlModelHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DeleteMLModel',
  postXAmzTargetAmazonML20141212DeleteMLModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
