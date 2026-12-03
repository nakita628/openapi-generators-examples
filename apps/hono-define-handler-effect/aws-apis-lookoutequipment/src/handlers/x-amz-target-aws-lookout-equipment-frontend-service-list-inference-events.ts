import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListInferenceEventsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceEvents',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceEventsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
