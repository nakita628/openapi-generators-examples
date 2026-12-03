import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDeleteModelHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteModel',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteModelHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
