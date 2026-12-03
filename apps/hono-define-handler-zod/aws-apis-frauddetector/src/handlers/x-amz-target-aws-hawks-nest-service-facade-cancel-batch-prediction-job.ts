import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJobHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCancelBatchPredictionJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CancelBatchPredictionJob',
  postXAmzTargetAWSHawksNestServiceFacadeCancelBatchPredictionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
