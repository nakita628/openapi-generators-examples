import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetUsageForecastHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetUsageForecastHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetUsageForecast',
  postXAmzTargetAWSInsightsIndexServiceGetUsageForecastHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
