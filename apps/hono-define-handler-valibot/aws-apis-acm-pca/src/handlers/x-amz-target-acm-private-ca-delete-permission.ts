import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCADeletePermissionHandler } from '../routes'

export const xAmzTargetAcmPrivateCaDeletePermissionHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.DeletePermission',
  postXAmzTargetACMPrivateCADeletePermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
