import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataHandler } from '../routes'

export const xAmzTargetLightsail20161128GetRelationalDatabaseMetricDataHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetRelationalDatabaseMetricData',
  postXAmzTargetLightsail20161128GetRelationalDatabaseMetricDataHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
