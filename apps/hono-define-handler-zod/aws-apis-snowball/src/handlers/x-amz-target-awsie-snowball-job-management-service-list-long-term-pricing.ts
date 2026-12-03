import { Hono } from 'hono'
import { postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingHandler } from '../routes'

export const xAmzTargetAwsieSnowballJobManagementServiceListLongTermPricingHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSIESnowballJobManagementService.ListLongTermPricing',
    postXAmzTargetAWSIESnowballJobManagementServiceListLongTermPricingHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
