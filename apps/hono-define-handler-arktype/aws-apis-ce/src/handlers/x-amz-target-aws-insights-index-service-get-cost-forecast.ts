import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetCostForecastHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetCostForecastHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostForecast',
  postXAmzTargetAWSInsightsIndexServiceGetCostForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
