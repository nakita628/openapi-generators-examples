import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeregisterInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeregisterInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeregisterInstance',
  postXAmzTargetOpsWorks20130218DeregisterInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
