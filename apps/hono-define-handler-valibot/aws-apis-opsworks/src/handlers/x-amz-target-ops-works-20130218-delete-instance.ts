import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeleteInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeleteInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeleteInstance',
  postXAmzTargetOpsWorks20130218DeleteInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
