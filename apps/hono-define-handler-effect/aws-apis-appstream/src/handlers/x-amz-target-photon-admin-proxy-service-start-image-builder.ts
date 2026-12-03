import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceStartImageBuilderHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceStartImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
  postXAmzTargetPhotonAdminProxyServiceStartImageBuilderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
