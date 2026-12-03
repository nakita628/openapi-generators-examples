import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006GetApplicationRevisionHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006GetApplicationRevisionHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetApplicationRevision',
  postXAmzTargetCodeDeploy20141006GetApplicationRevisionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
