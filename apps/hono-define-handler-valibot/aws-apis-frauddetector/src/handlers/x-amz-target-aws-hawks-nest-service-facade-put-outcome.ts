import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadePutOutcomeHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadePutOutcomeHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.PutOutcome',
  postXAmzTargetAWSHawksNestServiceFacadePutOutcomeHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
