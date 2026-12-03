import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212CreateDataSourceFromRDSHandler } from '../routes'

export const xAmzTargetAmazonMl20141212CreateDataSourceFromRdsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS',
  postXAmzTargetAmazonML20141212CreateDataSourceFromRDSHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
