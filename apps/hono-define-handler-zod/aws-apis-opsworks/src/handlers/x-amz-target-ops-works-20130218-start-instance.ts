import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218StartInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218StartInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.StartInstance',
  postXAmzTargetOpsWorks20130218StartInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
