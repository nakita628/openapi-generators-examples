import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218RegisterRdsDbInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218RegisterRdsDbInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance',
  postXAmzTargetOpsWorks20130218RegisterRdsDbInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
