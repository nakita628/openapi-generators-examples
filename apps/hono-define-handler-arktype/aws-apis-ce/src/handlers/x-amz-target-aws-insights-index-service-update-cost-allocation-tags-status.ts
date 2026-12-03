import { Hono } from 'hono'
import { postXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusHandler } from '../routes'

export const xAmzTargetAwsInsightsIndexServiceUpdateCostAllocationTagsStatusHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSInsightsIndexService.UpdateCostAllocationTagsStatus',
    postXAmzTargetAWSInsightsIndexServiceUpdateCostAllocationTagsStatusHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
