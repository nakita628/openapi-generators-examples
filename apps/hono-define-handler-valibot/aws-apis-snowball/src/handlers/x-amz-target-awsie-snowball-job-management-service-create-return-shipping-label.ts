import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateReturnShippingLabelHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateReturnShippingLabel',
    postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
