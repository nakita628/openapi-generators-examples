import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceCreateClusterHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateCluster',
  postXAmzTargetAWSIESnowballJobManagementServiceCreateClusterHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
