import { Hono } from 'hono'
import { postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsHandler } from '../routes'

export const xAmzTargetAwsLookoutEquipmentFrontendServiceListSensorStatisticsHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListSensorStatistics',
    postXAmzTargetAWSLookoutEquipmentFrontendServiceListSensorStatisticsHandler(
      async (c, { query, header, json }) => { throw new Error('Not implemented') },
    ),
  )
