import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006CreateDeploymentHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006CreateDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateDeployment',
  postXAmzTargetCodeDeploy20141006CreateDeploymentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
