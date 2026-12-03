import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetDatabaseHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetDatabase',
  postXAmzTargetAmazonAthenaGetDatabaseHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
