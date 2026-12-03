import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeBatchGetVariableHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeBatchGetVariableHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.BatchGetVariable',
  postXAmzTargetAWSHawksNestServiceFacadeBatchGetVariableHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
