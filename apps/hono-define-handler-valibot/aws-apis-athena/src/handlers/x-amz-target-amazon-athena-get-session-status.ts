import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetSessionStatusHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetSessionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetSessionStatus',
  postXAmzTargetAmazonAthenaGetSessionStatusHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
