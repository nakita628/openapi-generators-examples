import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateDetectorVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersion',
  postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
