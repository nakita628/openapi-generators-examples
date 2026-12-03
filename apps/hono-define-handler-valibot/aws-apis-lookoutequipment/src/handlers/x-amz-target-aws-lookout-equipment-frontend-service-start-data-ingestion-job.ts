import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceStartDataIngestionJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.StartDataIngestionJob',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceStartDataIngestionJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
