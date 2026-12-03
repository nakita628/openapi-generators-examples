import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetDimensionValuesHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetDimensionValuesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetDimensionValues',
  postXAmzTargetAWSInsightsIndexServiceGetDimensionValuesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
