import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceUpdateInferenceSchedulerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.UpdateInferenceScheduler',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceUpdateInferenceSchedulerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
