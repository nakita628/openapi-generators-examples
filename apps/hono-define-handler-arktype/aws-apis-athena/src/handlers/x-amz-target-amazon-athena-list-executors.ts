import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaListExecutorsHandler } from '../routes'

export const xAmzTargetAmazonAthenaListExecutorsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.ListExecutors',
  postXAmzTargetAmazonAthenaListExecutorsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
