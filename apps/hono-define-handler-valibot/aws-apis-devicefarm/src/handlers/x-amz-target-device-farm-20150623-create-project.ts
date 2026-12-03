import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623CreateProjectHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623CreateProjectHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.CreateProject',
  postXAmzTargetDeviceFarm20150623CreateProjectHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
