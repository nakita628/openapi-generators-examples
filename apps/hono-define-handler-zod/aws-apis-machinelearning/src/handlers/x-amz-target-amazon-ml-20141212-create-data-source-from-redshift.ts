import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftHandler } from '../routes'

export const xAmzTargetAmazonMl20141212CreateDataSourceFromRedshiftHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRedshift',
  postXAmzTargetAmazonML20141212CreateDataSourceFromRedshiftHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
