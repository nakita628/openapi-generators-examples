import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
  postXAmzTargetPhotonAdminProxyServiceCreateImageBuilderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
