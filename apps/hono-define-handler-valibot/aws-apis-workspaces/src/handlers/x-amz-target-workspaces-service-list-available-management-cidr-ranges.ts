import { Hono } from 'hono'
import { postXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesHandler } from '../routes'

export const xAmzTargetWorkspacesServiceListAvailableManagementCidrRangesHandler = new Hono().post(
  '/#X-Amz-Target=WorkspacesService.ListAvailableManagementCidrRanges',
  postXAmzTargetWorkspacesServiceListAvailableManagementCidrRangesHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
