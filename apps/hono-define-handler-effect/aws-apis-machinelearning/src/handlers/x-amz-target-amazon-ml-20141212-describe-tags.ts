import { Hono } from 'hono'
import { postXAmzTargetAmazonML20141212DescribeTagsHandler } from '../routes'

export const xAmzTargetAmazonMl20141212DescribeTagsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DescribeTags',
  postXAmzTargetAmazonML20141212DescribeTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
