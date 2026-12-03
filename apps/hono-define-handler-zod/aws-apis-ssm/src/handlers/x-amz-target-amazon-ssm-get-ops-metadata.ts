import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMGetOpsMetadataHandler } from '../routes'

export const xAmzTargetAmazonSsmGetOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetOpsMetadata',
  postXAmzTargetAmazonSSMGetOpsMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
