import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceCreateAccessControlConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.CreateAccessControlConfiguration',
    postXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
