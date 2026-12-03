import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeAddressesHandler = new Hono().post(
  '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeAddresses',
  postXAmzTargetAWSIESnowballJobManagementServiceDescribeAddressesHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
