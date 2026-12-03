import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceCreateModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateModel',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateModelHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
