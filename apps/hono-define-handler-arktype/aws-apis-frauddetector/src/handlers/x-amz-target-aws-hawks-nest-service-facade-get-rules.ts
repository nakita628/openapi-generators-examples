import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetRulesHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetRulesHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetRules',
  postXAmzTargetAWSHawksNestServiceFacadeGetRulesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
