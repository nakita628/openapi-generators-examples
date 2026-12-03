import { Hono } from 'hono'
import { postXAmzTargetAppRunnerListConnectionsHandler } from '../routes'

export const xAmzTargetAppRunnerListConnectionsHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.ListConnections',
  postXAmzTargetAppRunnerListConnectionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
