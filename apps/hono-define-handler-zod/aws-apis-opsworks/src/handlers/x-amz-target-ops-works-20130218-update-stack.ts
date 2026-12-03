import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateStackHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateStackHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateStack',
  postXAmzTargetOpsWorks20130218UpdateStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
