import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DescribeDataSourcesHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DescribeDataSourcesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DescribeDataSources',
  postXAmzTargetAmazonML20141212DescribeDataSourcesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
