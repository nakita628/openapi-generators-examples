import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3DecreaseReplicationFactorHandler } from '../routes'

export const xAmzTargetAmazonDaxv3DecreaseReplicationFactorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.DecreaseReplicationFactor',
  postXAmzTargetAmazonDAXV3DecreaseReplicationFactorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
