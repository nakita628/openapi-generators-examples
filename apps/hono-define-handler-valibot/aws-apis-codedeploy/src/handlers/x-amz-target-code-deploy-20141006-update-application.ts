import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006UpdateApplicationHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006UpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.UpdateApplication',
  postXAmzTargetCodeDeploy20141006UpdateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
