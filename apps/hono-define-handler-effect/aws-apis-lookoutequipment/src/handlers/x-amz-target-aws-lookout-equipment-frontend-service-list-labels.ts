import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListLabelsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
