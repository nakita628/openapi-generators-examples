import { Hono } from 'hono'
import {
  getActionDisassociateIpamResourceDiscoveryHandler,
  postActionDisassociateIpamResourceDiscoveryHandler,
} from '../routes'

export const actionDisassociateIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=DisassociateIpamResourceDiscovery',
    getActionDisassociateIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisassociateIpamResourceDiscovery',
    postActionDisassociateIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
