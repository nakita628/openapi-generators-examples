import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeCreateRuleHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeCreateRuleHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.CreateRule',
  postXAmzTargetAWSHawksNestServiceFacadeCreateRuleHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
