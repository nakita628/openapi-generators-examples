import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMCreateOpsMetadataHandler } from '../routes'

export const xAmzTargetAmazonSsmCreateOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.CreateOpsMetadata',
  postXAmzTargetAmazonSSMCreateOpsMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
