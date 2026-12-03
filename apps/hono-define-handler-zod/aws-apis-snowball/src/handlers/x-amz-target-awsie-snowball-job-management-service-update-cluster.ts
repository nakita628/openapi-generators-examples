import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateCluster',
  postXAmzTargetAWSIESnowballJobManagementServiceUpdateClusterHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
