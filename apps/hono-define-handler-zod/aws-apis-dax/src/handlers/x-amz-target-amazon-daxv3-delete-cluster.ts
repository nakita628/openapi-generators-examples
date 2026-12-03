import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DeleteClusterHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DeleteClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DeleteCluster',
  postXAmzTargetAmazonDAXV3DeleteClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
