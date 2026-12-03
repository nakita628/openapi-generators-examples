import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceGetSoftwareUpdatesHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.GetSoftwareUpdates',
  postXAmzTargetAWSIESnowballJobManagementServiceGetSoftwareUpdatesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
