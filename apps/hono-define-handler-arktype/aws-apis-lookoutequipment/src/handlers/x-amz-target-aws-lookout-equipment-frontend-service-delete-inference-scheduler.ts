import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDeleteInferenceSchedulerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DeleteInferenceScheduler',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceDeleteInferenceSchedulerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
