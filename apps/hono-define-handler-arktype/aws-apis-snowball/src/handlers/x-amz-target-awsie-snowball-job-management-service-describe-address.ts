import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeAddressHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddress',
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
