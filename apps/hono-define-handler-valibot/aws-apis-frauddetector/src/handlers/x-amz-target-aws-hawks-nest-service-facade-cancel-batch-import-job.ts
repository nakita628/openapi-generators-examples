import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJobHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCancelBatchImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchImportJob',
  postXAmzTargetAWSHawksNestServiceFacadeCancelBatchImportJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
