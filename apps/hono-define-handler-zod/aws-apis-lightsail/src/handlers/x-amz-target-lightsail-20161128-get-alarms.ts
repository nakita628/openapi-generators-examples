import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128GetAlarmsHandler } from '../routes'

export const xAmzTargetLightsail20161128GetAlarmsHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.GetAlarms',
  postXAmzTargetLightsail20161128GetAlarmsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
