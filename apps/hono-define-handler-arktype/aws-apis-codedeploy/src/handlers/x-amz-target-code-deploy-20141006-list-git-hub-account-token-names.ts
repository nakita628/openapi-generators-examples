import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListGitHubAccountTokenNames',
  postXAmzTargetCodeDeploy20141006ListGitHubAccountTokenNamesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
