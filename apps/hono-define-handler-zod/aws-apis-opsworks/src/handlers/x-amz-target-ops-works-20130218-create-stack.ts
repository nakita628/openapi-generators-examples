import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218CreateStackHandler } from '../routes'

export const xAmzTargetOpsWorks20130218CreateStackHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.CreateStack',
  postXAmzTargetOpsWorks20130218CreateStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
