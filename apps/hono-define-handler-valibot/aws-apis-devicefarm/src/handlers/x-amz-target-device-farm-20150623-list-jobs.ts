import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListJobsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListJobsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListJobs',
  postXAmzTargetDeviceFarm20150623ListJobsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
