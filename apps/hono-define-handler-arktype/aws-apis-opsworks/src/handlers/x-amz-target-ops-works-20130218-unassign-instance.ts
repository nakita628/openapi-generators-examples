import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218UnassignInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218UnassignInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UnassignInstance',
  postXAmzTargetOpsWorks20130218UnassignInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
