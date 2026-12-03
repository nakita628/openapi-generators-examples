import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteResourceDataSyncHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteResourceDataSyncHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteResourceDataSync',
  postXAmzTargetAmazonSSMDeleteResourceDataSyncHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
