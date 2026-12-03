import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMUpdateDocumentMetadataHandler } from '../routes'

export const xAmzTargetAmazonSsmUpdateDocumentMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.UpdateDocumentMetadata',
  postXAmzTargetAmazonSSMUpdateDocumentMetadataHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
