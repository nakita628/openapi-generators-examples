import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListOpsMetadataHandler } from '../routes'

export const xAmzTargetAmazonSsmListOpsMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListOpsMetadata',
  postXAmzTargetAmazonSSMListOpsMetadataHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
