import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetOutcomesHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetOutcomesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetOutcomes',
  postXAmzTargetAWSHawksNestServiceFacadeGetOutcomesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
