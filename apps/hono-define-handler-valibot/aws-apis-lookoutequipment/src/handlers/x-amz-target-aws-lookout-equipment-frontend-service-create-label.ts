import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceCreateLabelHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabel',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
