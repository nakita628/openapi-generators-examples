import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaTagResourceHandler } from '../routes'

export const xAmzTargetAmazonAthenaTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.TagResource',
  postXAmzTargetAmazonAthenaTagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
