import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreateResourceDataSyncHandler } from '../routes'

export const xAmzTargetAmazonSsmCreateResourceDataSyncHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateResourceDataSync',
  postXAmzTargetAmazonSSMCreateResourceDataSyncHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
