import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceListEntitledApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
  postXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
