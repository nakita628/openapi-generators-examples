import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeGetDetectorVersionHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeGetDetectorVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSHawksNestServiceFacade.GetDetectorVersion',
  postXAmzTargetAWSHawksNestServiceFacadeGetDetectorVersionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
