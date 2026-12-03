import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetBatchImportJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchImportJobs',
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchImportJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
