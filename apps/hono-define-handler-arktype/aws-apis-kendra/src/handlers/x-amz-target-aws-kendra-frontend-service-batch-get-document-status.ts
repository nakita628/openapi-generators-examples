import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceBatchGetDocumentStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.BatchGetDocumentStatus',
  postXAmzTargetAWSKendraFrontendServiceBatchGetDocumentStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
