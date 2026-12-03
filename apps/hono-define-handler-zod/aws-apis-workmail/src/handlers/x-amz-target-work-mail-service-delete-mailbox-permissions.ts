import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceDeleteMailboxPermissionsHandler } from '../routes'

export const xAmzTargetWorkMailServiceDeleteMailboxPermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.DeleteMailboxPermissions',
  postXAmzTargetWorkMailServiceDeleteMailboxPermissionsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
