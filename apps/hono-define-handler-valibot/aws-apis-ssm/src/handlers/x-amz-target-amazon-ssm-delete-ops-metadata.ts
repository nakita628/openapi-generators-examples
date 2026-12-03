import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMDeleteOpsMetadataHandler } from '../routes'

export const xAmzTargetAmazonSsmDeleteOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteOpsMetadata',
  postXAmzTargetAmazonSSMDeleteOpsMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
