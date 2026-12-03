import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetSessionHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetSession',
  postXAmzTargetAmazonAthenaGetSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
