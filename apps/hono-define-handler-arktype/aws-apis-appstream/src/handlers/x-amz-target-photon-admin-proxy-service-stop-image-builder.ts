import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceStopImageBuilderHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceStopImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
  postXAmzTargetPhotonAdminProxyServiceStopImageBuilderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
