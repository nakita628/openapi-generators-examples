import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceBatchDeleteDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.BatchDeleteDocument',
  postXAmzTargetAWSKendraFrontendServiceBatchDeleteDocumentHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
