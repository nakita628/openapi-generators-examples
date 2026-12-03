import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansUtilizationDetailsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansUtilizationDetails',
    postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansUtilizationDetailsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
