import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJobHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteBatchPredictionJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteBatchPredictionJob',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteBatchPredictionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
