import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaStartSessionHandler } from '../routes'

export const xAmzTargetAmazonAthenaStartSessionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.StartSession',
  postXAmzTargetAmazonAthenaStartSessionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
