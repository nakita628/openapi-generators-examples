import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceDescribeCostCategoryDefinitionHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.DescribeCostCategoryDefinition',
    postXAmzTargetAWSInsightsIndexServiceDescribeCostCategoryDefinitionHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
