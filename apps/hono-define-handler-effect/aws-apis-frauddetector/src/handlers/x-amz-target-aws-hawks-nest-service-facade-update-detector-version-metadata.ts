import { Hono } from 'hono'
import { postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadataHandler } from '../routes'

export const xAmzTargetAwsHawksNestServiceFacadeUpdateDetectorVersionMetadataHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersionMetadata',
    postXAmzTargetAWSHawksNestServiceFacadeUpdateDetectorVersionMetadataHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
