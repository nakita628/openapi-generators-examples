import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceDeleteCostCategoryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.DeleteCostCategoryDefinition',
  postXAmzTargetAWSInsightsIndexServiceDeleteCostCategoryDefinitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
