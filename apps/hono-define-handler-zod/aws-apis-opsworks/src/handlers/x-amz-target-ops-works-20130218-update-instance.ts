import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateInstance',
  postXAmzTargetOpsWorks20130218UpdateInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
