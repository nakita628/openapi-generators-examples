import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceUpdateAccessControlConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.UpdateAccessControlConfiguration',
    postXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
