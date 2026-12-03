import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceGetCostCategoriesHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceGetCostCategoriesHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.GetCostCategories',
  postXAmzTargetAWSInsightsIndexServiceGetCostCategoriesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
