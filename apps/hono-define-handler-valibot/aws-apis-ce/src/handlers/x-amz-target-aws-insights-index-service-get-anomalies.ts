import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetAnomaliesHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetAnomaliesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetAnomalies',
  postXAmzTargetAWSInsightsIndexServiceGetAnomaliesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
