import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetBatchPredictionJobsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetBatchPredictionJobs',
  postXAmzTargetAWSHawksNestServiceFacadeGetBatchPredictionJobsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
