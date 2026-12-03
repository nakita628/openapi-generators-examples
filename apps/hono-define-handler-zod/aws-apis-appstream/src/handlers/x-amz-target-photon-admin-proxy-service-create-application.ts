import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceCreateApplicationHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceCreateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.CreateApplication',
  postXAmzTargetPhotonAdminProxyServiceCreateApplicationHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
