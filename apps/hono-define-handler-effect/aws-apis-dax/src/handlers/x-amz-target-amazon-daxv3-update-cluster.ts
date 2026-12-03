import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3UpdateClusterHandler } from '../routes'

export const xAmzTargetAmazonDaxv3UpdateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.UpdateCluster',
  postXAmzTargetAmazonDAXV3UpdateClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
