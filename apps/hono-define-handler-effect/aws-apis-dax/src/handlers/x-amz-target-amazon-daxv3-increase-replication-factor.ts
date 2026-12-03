import { Hono } from 'hono'
import { postXAmzTargetAmazonDAXV3IncreaseReplicationFactorHandler } from '../routes'

export const xAmzTargetAmazonDaxv3IncreaseReplicationFactorHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDAXV3.IncreaseReplicationFactor',
  postXAmzTargetAmazonDAXV3IncreaseReplicationFactorHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
