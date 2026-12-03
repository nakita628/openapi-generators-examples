import { Hono } from 'hono'
import {
  getActionDescribeIpamResourceDiscoveryAssociationsHandler,
  postActionDescribeIpamResourceDiscoveryAssociationsHandler,
} from '../routes'

export const actionDescribeIpamResourceDiscoveryAssociationsHandler = new Hono()
  .get(
    '/#Action=DescribeIpamResourceDiscoveryAssociations',
    getActionDescribeIpamResourceDiscoveryAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DescribeIpamResourceDiscoveryAssociations',
    postActionDescribeIpamResourceDiscoveryAssociationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
