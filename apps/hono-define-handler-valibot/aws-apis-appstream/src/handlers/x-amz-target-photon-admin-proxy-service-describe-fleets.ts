import { Hono } from 'hono'
import { postXAmzTargetPhotonAdminProxyServiceDescribeFleetsHandler } from '../routes'

export const xAmzTargetPhotonAdminProxyServiceDescribeFleetsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeFleets',
  postXAmzTargetPhotonAdminProxyServiceDescribeFleetsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
