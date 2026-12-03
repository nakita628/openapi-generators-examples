import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006ListApplicationRevisionsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006ListApplicationRevisionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.ListApplicationRevisions',
  postXAmzTargetCodeDeploy20141006ListApplicationRevisionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
