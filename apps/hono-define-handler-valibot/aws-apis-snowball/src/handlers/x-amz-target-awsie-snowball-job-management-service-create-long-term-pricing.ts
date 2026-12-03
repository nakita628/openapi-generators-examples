import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceCreateLongTermPricingHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.CreateLongTermPricing',
    postXAmzTargetAWSIESnowballJobManagementServiceCreateLongTermPricingHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
