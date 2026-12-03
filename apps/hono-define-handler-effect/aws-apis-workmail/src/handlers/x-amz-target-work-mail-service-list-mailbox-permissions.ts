import { Hono } from 'hono'
import { postXAmzTargetWorkMailServiceListMailboxPermissionsHandler } from '../routes'

export const xAmzTargetWorkMailServiceListMailboxPermissionsHandler = new Hono().post(
  '/#X-Amz-Target=WorkMailService.ListMailboxPermissions',
  postXAmzTargetWorkMailServiceListMailboxPermissionsHandler(
    async (c, { query, header, json }) => { throw new Error('Not implemented') },
  ),
)
