import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListInferenceSchedulersHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListInferenceSchedulers',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceListInferenceSchedulersHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
