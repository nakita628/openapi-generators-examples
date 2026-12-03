import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansUtilizationHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilization',
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
