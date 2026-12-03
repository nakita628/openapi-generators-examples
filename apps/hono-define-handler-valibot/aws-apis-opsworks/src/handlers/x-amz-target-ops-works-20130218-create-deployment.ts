import { Hono } from 'hono'
import { postXAmzTargetOpsWorks20130218CreateDeploymentHandler } from '../routes'

export const xAmzTargetOpsWorks20130218CreateDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.CreateDeployment',
  postXAmzTargetOpsWorks20130218CreateDeploymentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
