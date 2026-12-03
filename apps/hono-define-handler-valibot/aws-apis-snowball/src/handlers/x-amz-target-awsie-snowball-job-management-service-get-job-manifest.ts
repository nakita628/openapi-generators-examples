import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceGetJobManifestHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.GetJobManifest',
  postXAmzTargetAWSIESnowballJobManagementServiceGetJobManifestHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
