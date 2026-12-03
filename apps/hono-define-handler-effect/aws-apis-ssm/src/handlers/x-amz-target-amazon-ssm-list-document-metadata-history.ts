import { Hono } from 'hono'
import { postXAmzTargetAmazonSSMListDocumentMetadataHistoryHandler } from '../routes'

export const xAmzTargetAmazonSsmListDocumentMetadataHistoryHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListDocumentMetadataHistory',
  postXAmzTargetAmazonSSMListDocumentMetadataHistoryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
