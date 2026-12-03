import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218CreateInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218CreateInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.CreateInstance',
  postXAmzTargetOpsWorks20130218CreateInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
