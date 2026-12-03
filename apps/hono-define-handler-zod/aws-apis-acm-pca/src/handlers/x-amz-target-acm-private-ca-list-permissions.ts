import { Hono } from 'hono'
import { postXAmzTargetACMPrivateCAListPermissionsHandler } from '../routes'

export const xAmzTargetAcmPrivateCaListPermissionsHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.ListPermissions',
  postXAmzTargetACMPrivateCAListPermissionsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
