import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212UpdateMLModelHandler } from '../routes'

export const xAmzTargetAmazonMl20141212UpdateMlModelHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.UpdateMLModel',
  postXAmzTargetAmazonML20141212UpdateMLModelHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
