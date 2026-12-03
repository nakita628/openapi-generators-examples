import { Hono } from 'hono'
import {
  getActionCreateIpamResourceDiscoveryHandler,
  postActionCreateIpamResourceDiscoveryHandler,
} from '../routes'

export const actionCreateIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=CreateIpamResourceDiscovery',
    getActionCreateIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateIpamResourceDiscovery',
    postActionCreateIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
