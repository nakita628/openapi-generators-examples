import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteGitHubAccountToken',
  postXAmzTargetCodeDeploy20141006DeleteGitHubAccountTokenHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
