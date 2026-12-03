import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218CloneStackHandler } from '../routes'

export const xAmzTargetOpsWorks20130218CloneStackHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.CloneStack',
  postXAmzTargetOpsWorks20130218CloneStackHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
