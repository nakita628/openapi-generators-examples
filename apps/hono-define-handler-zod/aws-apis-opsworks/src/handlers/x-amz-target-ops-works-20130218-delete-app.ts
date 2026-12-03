import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeleteAppHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeleteAppHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeleteApp',
  postXAmzTargetOpsWorks20130218DeleteAppHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
