import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListDataIngestionJobsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListDataIngestionJobs',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceListDataIngestionJobsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
