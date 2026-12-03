import { Hono } from 'hono'
import { postXAmzTargetAppRunnerDeleteConnectionHandler } from '../routes'

export const xAmzTargetAppRunnerDeleteConnectionHandler = new Hono().post(
  '/#X-Amz-Target=AppRunner.DeleteConnection',
  postXAmzTargetAppRunnerDeleteConnectionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
