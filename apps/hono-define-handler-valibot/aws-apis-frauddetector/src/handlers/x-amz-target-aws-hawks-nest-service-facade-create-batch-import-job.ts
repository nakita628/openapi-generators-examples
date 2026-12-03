import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJobHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCreateBatchImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchImportJob',
  postXAmzTargetAWSHawksNestServiceFacadeCreateBatchImportJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
