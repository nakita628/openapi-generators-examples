import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ScheduleRunHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ScheduleRunHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ScheduleRun',
  postXAmzTargetDeviceFarm20150623ScheduleRunHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
