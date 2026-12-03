import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteResourcesByExternalId',
  postXAmzTargetCodeDeploy20141006DeleteResourcesByExternalIdHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
