import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceUntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UntagResource',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUntagResourceHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
