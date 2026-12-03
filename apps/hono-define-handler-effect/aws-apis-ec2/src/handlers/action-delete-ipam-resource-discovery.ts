import { Hono } from 'hono'
import {
  getActionDeleteIpamResourceDiscoveryHandler,
  postActionDeleteIpamResourceDiscoveryHandler,
} from '../routes'

export const actionDeleteIpamResourceDiscoveryHandler = new Hono()
  .get(
    '/#Action=DeleteIpamResourceDiscovery',
    getActionDeleteIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteIpamResourceDiscovery',
    postActionDeleteIpamResourceDiscoveryHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
