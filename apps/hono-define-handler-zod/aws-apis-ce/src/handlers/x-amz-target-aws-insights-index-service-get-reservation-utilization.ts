import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetReservationUtilizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetReservationUtilization',
  postXAmzTargetAWSInsightsIndexServiceGetReservationUtilizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
