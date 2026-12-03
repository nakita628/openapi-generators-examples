import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListDeploymentsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListDeploymentsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListDeployments',
  postXAmzTargetCodeDeploy20141006ListDeploymentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
