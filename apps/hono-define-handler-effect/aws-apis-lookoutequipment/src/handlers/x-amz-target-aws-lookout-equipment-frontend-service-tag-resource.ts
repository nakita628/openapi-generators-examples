import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceTagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.TagResource',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceTagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
