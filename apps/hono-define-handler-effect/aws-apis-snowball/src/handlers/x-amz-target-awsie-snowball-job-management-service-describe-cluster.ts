import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeClusterHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeCluster',
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeClusterHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
