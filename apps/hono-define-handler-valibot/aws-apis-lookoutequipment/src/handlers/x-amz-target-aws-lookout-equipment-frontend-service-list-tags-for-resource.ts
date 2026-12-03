import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListTagsForResource',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceListTagsForResourceHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
