import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218ListTagsHandler } from '../routes'

export const xAmzTargetOpsWorks20130218ListTagsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.ListTags',
  postXAmzTargetOpsWorks20130218ListTagsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
