import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006TagResourceHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.TagResource',
  postXAmzTargetCodeDeploy20141006TagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
