import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3CreateClusterHandler } from '../routes'

export const xAmzTargetAmazonDaxv3CreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.CreateCluster',
  postXAmzTargetAmazonDAXV3CreateClusterHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
