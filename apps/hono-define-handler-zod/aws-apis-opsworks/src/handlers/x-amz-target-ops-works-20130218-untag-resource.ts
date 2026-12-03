import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UntagResourceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UntagResource',
  postXAmzTargetOpsWorks20130218UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
