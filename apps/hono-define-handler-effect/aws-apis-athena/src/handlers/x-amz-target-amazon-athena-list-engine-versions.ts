import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListEngineVersionsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListEngineVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListEngineVersions',
  postXAmzTargetAmazonAthenaListEngineVersionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
