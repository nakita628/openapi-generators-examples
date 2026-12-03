import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatusHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateModelVersionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateModelVersionStatus',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateModelVersionStatusHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
