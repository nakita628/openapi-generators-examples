import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceCreateCostCategoryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.CreateCostCategoryDefinition',
  postXAmzTargetAWSInsightsIndexServiceCreateCostCategoryDefinitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
