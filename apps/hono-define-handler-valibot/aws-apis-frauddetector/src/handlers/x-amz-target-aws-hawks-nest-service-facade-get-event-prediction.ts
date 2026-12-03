import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetEventPredictionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetEventPrediction',
  postXAmzTargetAWSHawksNestServiceFacadeGetEventPredictionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
