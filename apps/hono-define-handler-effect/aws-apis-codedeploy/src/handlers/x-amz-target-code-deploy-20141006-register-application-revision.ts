import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006RegisterApplicationRevisionHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006RegisterApplicationRevisionHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.RegisterApplicationRevision',
  postXAmzTargetCodeDeploy20141006RegisterApplicationRevisionHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
