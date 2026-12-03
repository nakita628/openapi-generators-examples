import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006StopDeploymentHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006StopDeploymentHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.StopDeployment',
  postXAmzTargetCodeDeploy20141006StopDeploymentHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
