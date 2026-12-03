import { Hono } from 'hono'
import { postXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationHandler } from '../routes'

export const xAmzTargetAwsKendraFrontendServiceDeleteAccessControlConfigurationHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSKendraFrontendService.DeleteAccessControlConfiguration',
    postXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
