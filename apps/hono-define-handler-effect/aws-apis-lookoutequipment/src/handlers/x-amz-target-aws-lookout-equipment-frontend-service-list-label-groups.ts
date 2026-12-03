import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListLabelGroupsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups',
  postXAmzTargetAWSLookoutEquipmentFrontendServiceListLabelGroupsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
