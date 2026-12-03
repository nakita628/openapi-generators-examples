import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006DeleteApplicationHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006DeleteApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.DeleteApplication',
  postXAmzTargetCodeDeploy20141006DeleteApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
