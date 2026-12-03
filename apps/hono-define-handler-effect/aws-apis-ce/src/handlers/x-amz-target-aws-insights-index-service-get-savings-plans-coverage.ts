import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetSavingsPlansCoverageHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetSavingsPlansCoverage',
  postXAmzTargetAWSInsightsIndexServiceGetSavingsPlansCoverageHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
