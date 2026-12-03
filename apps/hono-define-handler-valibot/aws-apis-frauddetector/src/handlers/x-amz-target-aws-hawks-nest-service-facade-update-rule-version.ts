import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateRuleVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleVersion',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
