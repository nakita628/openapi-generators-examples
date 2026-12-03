import { Hono } from 'hono'
import { postXAmzTargetCodeDeploy20141006CreateApplicationHandler } from '../routes'

export const xAmzTargetCodeDeploy20141006CreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=CodeDeploy_20141006.CreateApplication',
  postXAmzTargetCodeDeploy20141006CreateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
