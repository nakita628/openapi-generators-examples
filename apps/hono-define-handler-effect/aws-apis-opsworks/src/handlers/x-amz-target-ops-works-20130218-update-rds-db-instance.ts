import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UpdateRdsDbInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UpdateRdsDbInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance',
  postXAmzTargetOpsWorks20130218UpdateRdsDbInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
