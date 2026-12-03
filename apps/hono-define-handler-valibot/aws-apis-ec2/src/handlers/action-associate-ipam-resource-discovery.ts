import { Hono } from 'hono'
import {
  getActionAssociateIpamResourceDiscoveryHandler,
  postActionAssociateIpamResourceDiscoveryHandler,
} from '../routes'

export const actionAssociateIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=AssociateIpamResourceDiscovery',
    getActionAssociateIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AssociateIpamResourceDiscovery',
    postActionAssociateIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
