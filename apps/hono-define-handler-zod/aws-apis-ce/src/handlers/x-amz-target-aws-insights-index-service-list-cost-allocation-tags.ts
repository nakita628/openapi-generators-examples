import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceListCostAllocationTagsHandler = new Hono().post(
  '/#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
  postXAmzTargetAWSInsightsIndexServiceListCostAllocationTagsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
