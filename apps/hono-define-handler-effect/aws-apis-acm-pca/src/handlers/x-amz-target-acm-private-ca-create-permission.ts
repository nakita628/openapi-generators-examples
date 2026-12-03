import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCACreatePermissionHandler } from '../routes'

export const xAmzTargetAcmPrivateCaCreatePermissionHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.CreatePermission',
  postXAmzTargetACMPrivateCACreatePermissionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
