import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceDescribeReturnShippingLabelHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.DescribeReturnShippingLabel',
    postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
