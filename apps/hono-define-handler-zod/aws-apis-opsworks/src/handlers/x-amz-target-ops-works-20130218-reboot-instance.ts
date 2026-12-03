import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218RebootInstanceHandler } from '../routes'

export const xAmzTargetOpsWorks20130218RebootInstanceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.RebootInstance',
  postXAmzTargetOpsWorks20130218RebootInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
