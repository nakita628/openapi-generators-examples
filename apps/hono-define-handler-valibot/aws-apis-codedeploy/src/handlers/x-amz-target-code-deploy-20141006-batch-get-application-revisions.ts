import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplicationRevisions',
  postXAmzTargetCodeDeploy20141006BatchGetApplicationRevisionsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
