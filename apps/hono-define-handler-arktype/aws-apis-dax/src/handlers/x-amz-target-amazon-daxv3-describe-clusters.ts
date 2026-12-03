import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DescribeClustersHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DescribeClustersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DescribeClusters',
  postXAmzTargetAmazonDAXV3DescribeClustersHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
