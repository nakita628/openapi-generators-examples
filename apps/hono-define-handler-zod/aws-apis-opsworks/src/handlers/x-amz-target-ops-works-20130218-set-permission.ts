import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218SetPermissionHandler } from '../routes'

export const xAmzTargetOpsWorks20130218SetPermissionHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.SetPermission',
  postXAmzTargetOpsWorks20130218SetPermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
