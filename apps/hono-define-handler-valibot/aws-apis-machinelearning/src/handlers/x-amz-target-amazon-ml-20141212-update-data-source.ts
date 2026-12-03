import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212UpdateDataSourceHandler } from '../routes'

export const xAmzTargetAmazonMl20141212UpdateDataSourceHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.UpdateDataSource',
  postXAmzTargetAmazonML20141212UpdateDataSourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
