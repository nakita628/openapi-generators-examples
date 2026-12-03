import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateAppHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateAppHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateApp',
  postXAmzTargetOpsWorks20130218UpdateAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
