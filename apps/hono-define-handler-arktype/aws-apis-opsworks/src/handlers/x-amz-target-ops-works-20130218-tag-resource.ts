import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218TagResourceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.TagResource',
  postXAmzTargetOpsWorks20130218TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
