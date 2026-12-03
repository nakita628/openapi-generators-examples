import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218CreateAppHandler } from '../routes'

export const xAmzTargetOpsWorks20130218CreateAppHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.CreateApp',
  postXAmzTargetOpsWorks20130218CreateAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
