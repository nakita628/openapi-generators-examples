import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateModelVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersion',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
