import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDeleteLabelGroupHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabelGroup',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelGroupHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
