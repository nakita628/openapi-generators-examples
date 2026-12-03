import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceListCompatibleImagesHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
    postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImagesHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
