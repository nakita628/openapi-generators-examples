import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218AssignInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218AssignInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.AssignInstance',
  postXAmzTargetOpsWorks20130218AssignInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
