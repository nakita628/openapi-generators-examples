import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006GetApplicationHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006GetApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.GetApplication',
  postXAmzTargetCodeDeploy20141006GetApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
