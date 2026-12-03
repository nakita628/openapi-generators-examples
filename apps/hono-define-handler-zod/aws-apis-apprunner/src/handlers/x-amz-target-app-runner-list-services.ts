import { Hono } from 'hono'
import { postXAmzTargetAppRunnerListServicesHandler } from '../routes'

export const xAmzTargetAppRunnerListServicesHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListServices',
  postXAmzTargetAppRunnerListServicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
