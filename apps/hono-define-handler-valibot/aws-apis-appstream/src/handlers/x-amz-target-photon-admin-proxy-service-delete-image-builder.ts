import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDeleteImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder',
  postXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
