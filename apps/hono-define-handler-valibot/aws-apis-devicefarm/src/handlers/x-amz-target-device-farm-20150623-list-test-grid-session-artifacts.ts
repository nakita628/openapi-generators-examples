import { Hono } from 'hono'
import { postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsHandler } from '../routes'

export const xAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsHandler = new Hono().post(
  '/#X-Amz-Target=DeviceFarm_20150623.ListTestGridSessionArtifacts',
  postXAmzTargetDeviceFarm20150623ListTestGridSessionArtifactsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
