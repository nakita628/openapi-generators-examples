import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceUpdateLongTermPricingHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.UpdateLongTermPricing',
    postXAmzTargetAWSIESnowballJobManagementServiceUpdateLongTermPricingHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
