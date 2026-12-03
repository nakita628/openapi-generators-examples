import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218RegisterInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218RegisterInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.RegisterInstance',
  postXAmzTargetOpsWorks20130218RegisterInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
