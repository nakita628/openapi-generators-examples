import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsHandler =
  new Hono().post(
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
    postXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsHandler(
      async (c, { header, json }) => { throw new Error('Not implemented') },
    ),
  )
