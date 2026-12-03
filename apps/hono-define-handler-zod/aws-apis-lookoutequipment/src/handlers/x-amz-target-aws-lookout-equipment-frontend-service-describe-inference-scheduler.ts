import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDescribeInferenceSchedulerHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeInferenceScheduler',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeInferenceSchedulerHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
