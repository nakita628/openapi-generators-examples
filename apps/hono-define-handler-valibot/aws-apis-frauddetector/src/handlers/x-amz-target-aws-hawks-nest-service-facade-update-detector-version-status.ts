import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatusHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateDetectorVersionStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionStatus',
    postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
