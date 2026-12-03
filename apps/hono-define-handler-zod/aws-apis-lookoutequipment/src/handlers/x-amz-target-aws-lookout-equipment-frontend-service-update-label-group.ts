import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceUpdateLabelGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateLabelGroup',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateLabelGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
