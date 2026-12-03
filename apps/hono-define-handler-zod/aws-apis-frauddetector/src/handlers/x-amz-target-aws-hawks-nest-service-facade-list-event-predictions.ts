import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeListEventPredictionsHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeListEventPredictionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.ListEventPredictions',
  postXAmzTargetAWSHawksNestServiceFacadeListEventPredictionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
