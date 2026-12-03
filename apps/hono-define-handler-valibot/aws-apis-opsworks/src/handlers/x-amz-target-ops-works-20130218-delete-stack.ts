import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeleteStackHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeleteStackHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeleteStack',
  postXAmzTargetOpsWorks20130218DeleteStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
