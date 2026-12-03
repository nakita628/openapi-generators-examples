import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceStartInferenceSchedulerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartInferenceScheduler',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceStartInferenceSchedulerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
