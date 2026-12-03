import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListResourceDataSyncHandler } from '../routes'

export const xAmzTargetAmazonSsmListResourceDataSyncHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListResourceDataSync',
  postXAmzTargetAmazonSSMListResourceDataSyncHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
