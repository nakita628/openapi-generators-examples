import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceDescribeDataIngestionJobHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.DescribeDataIngestionJob',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceDescribeDataIngestionJobHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
