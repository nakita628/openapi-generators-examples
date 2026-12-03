import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceStopInferenceSchedulerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StopInferenceScheduler',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceStopInferenceSchedulerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
