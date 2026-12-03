import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadataHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateRuleMetadataHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleMetadata',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateRuleMetadataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
