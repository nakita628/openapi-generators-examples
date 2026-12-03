import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListInferenceExecutionsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceExecutions',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceExecutionsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
