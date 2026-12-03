import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListArtifactsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListArtifactsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListArtifacts',
  postXAmzTargetDeviceFarm20150623ListArtifactsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
