import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128PutAlarmHandler } from '../routes'

export const xAmzTargetLightsail20161128PutAlarmHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.PutAlarm',
  postXAmzTargetLightsail20161128PutAlarmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
