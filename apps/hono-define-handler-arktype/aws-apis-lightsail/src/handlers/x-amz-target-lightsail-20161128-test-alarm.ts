import { Hono } from 'hono'
import { postXAmzTargetLightsail20161128TestAlarmHandler } from '../routes'

export const xAmzTargetLightsail20161128TestAlarmHandler = new Hono().post(
  '/#X-Amz-Target=Lightsail_20161128.TestAlarm',
  postXAmzTargetLightsail20161128TestAlarmHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
