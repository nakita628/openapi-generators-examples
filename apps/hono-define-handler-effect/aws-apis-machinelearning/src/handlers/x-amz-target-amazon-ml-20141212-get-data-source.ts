import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212GetDataSourceHandler } from '../routes'

export const xAmzTargetAmazonMl20141212GetDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.GetDataSource',
  postXAmzTargetAmazonML20141212GetDataSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
