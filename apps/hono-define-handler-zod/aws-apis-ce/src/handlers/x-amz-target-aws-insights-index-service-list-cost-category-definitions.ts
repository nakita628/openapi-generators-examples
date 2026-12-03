import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceListCostCategoryDefinitionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.ListCostCategoryDefinitions',
  postXAmzTargetAWSInsightsIndexServiceListCostCategoryDefinitionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
