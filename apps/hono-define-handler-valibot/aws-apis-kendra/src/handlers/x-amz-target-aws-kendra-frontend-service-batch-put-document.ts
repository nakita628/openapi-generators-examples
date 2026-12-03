import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceBatchPutDocumentHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceBatchPutDocumentHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.BatchPutDocument',
  postXAmzTargetAWSKendraFrontendServiceBatchPutDocumentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
