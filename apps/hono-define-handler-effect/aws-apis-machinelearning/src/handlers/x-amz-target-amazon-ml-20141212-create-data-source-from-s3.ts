import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212CreateDataSourceFromS3Handler } from '../routes'

export const xAmzTargetAmazonMl20141212CreateDataSourceFromS3Handler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromS3',
  postXAmzTargetAmazonML20141212CreateDataSourceFromS3Handler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
