import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceUpdateCostCategoryDefinitionHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostCategoryDefinition',
  postXAmzTargetAWSInsightsIndexServiceUpdateCostCategoryDefinitionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
