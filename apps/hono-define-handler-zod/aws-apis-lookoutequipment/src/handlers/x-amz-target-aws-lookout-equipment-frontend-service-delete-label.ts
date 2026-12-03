import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDeleteLabelHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteLabel',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteLabelHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
