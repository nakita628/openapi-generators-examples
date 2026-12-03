import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteOutcomeHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteOutcomeHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteOutcome',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteOutcomeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
