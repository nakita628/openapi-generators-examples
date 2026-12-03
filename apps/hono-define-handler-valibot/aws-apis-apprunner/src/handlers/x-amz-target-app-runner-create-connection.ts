import { Hono } from 'hono'
import { postXAmzTargetAppRunnerCreateConnectionHandler } from '../routes'

export const xAmzTargetAppRunnerCreateConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.CreateConnection',
  postXAmzTargetAppRunnerCreateConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
