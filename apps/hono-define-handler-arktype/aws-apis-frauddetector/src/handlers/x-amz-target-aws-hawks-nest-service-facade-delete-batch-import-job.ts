import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJobHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteBatchImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchImportJob',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchImportJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
