import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateResourceDataSyncHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateResourceDataSyncHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateResourceDataSync',
  postXAmzTargetAmazonSSMUpdateResourceDataSyncHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
