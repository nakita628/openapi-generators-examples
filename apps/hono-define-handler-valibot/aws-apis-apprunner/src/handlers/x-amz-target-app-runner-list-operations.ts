import { Hono } from 'hono'
import { postXAmzTargetAppRunnerListOperationsHandler } from '../routes'

export const xAmzTargetAppRunnerListOperationsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListOperations',
  postXAmzTargetAppRunnerListOperationsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
