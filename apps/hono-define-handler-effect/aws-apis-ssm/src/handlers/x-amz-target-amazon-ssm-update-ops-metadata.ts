import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateOpsMetadataHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateOpsMetadata',
  postXAmzTargetAmazonSSMUpdateOpsMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
