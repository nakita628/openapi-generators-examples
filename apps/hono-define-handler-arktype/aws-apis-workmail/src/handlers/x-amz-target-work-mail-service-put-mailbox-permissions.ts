import { Hono } from 'hono'
import { postXAmzTargetWorkMailServicePutMailboxPermissionsHandler } from '../routes'

export const xAmzTargetWorkMailServicePutMailboxPermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.PutMailboxPermissions',
  postXAmzTargetWorkMailServicePutMailboxPermissionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
