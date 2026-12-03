import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeDeleteRuleHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeDeleteRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteRule',
  postXAmzTargetAWSHawksNestServiceFacadeDeleteRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
