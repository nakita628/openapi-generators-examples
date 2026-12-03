import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DeleteDataSourceHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DeleteDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DeleteDataSource',
  postXAmzTargetAmazonML20141212DeleteDataSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
