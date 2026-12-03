import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    postXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
