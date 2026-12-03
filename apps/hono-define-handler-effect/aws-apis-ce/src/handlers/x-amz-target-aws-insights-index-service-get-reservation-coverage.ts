import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetReservationCoverageHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetReservationCoverageHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetReservationCoverage',
  postXAmzTargetAWSInsightsIndexServiceGetReservationCoverageHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
