import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListUniqueProblemsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListUniqueProblemsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListUniqueProblems',
  postXAmzTargetDeviceFarm20150623ListUniqueProblemsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
