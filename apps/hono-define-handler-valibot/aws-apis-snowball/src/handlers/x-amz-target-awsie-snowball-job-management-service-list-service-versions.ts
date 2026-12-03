import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceListServiceVersionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListServiceVersions',
    postXAmzTargetAWSIESnowballJobManagementServiceListServiceVersionsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
