import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218StartStackHandler } from '../routes'

export const xAmzTargetOpsWorks20130218StartStackHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.StartStack',
  postXAmzTargetOpsWorks20130218StartStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
