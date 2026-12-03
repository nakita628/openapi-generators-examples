import { Hono } from 'hono'
import { postXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsHandler } from '../routes'

export const xAmzTargetAmazonAthenaGetQueryRuntimeStatisticsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.GetQueryRuntimeStatistics',
  postXAmzTargetAmazonAthenaGetQueryRuntimeStatisticsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
