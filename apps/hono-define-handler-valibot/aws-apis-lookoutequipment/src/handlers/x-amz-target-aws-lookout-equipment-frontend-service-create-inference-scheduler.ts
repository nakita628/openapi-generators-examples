import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceCreateInferenceSchedulerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.CreateInferenceScheduler',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceCreateInferenceSchedulerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
