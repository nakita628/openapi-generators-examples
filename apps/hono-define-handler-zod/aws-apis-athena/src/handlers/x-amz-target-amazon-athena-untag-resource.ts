import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaUntagResourceHandler } from '../routes'

export const xAmzTargetAmazonAthenaUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.UntagResource',
  postXAmzTargetAmazonAthenaUntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
