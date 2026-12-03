import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006GetDeploymentInstanceHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006GetDeploymentInstanceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentInstance',
  postXAmzTargetCodeDeploy20141006GetDeploymentInstanceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
