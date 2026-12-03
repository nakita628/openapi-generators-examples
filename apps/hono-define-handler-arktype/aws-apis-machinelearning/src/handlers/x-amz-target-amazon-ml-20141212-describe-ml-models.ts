import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DescribeMLModelsHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DescribeMlModelsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DescribeMLModels',
  postXAmzTargetAmazonML20141212DescribeMLModelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
