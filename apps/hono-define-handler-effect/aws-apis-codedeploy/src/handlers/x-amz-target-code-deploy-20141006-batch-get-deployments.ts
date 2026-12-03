import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006BatchGetDeploymentsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006BatchGetDeploymentsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetDeployments',
  postXAmzTargetCodeDeploy20141006BatchGetDeploymentsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
