import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJobHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCreateBatchPredictionJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateBatchPredictionJob',
  postXAmzTargetAWSHawksNestServiceFacadeCreateBatchPredictionJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
