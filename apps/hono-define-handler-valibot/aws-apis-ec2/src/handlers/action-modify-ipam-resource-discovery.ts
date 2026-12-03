import { Hono } from 'hono'
import {
  getActionModifyIpamResourceDiscoveryHandler,
  postActionModifyIpamResourceDiscoveryHandler,
} from '../routes'

export const actionModifyIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=ModifyIpamResourceDiscovery',
    getActionModifyIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ModifyIpamResourceDiscovery',
    postActionModifyIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
