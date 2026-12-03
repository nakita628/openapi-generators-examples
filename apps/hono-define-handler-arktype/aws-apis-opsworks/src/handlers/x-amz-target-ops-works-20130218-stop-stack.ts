import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218StopStackHandler } from '../routes'

export const xAmzTargetOpsWorks20130218StopStackHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.StopStack',
  postXAmzTargetOpsWorks20130218StopStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
