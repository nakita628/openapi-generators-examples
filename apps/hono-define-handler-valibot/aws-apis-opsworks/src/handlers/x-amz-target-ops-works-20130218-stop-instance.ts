import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218StopInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218StopInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.StopInstance',
  postXAmzTargetOpsWorks20130218StopInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
