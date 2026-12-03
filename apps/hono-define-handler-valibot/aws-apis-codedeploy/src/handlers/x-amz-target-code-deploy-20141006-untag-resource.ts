import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006UntagResourceHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006UntagResourceHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UntagResource',
  postXAmzTargetCodeDeploy20141006UntagResourceHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
