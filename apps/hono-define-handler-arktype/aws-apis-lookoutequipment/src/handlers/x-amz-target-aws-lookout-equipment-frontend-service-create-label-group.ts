import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceCreateLabelGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateLabelGroup',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateLabelGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
