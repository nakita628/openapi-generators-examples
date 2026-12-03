import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218DeregisterRdsDbInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance',
  postXAmzTargetOpsWorks20130218DeregisterRdsDbInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
