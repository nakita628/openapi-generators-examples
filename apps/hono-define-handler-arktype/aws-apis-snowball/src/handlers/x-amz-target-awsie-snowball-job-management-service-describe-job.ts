import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceDescribeJobHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeJob',
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeJobHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
