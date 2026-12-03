import { Hono } from 'hono'
import {
  getActionGetIpamDiscoveredAccountsHandler,
  postActionGetIpamDiscoveredAccountsHandler,
} from '../routes'

export const actionGetIpamDiscoveredAccountsHandler = new Hono()
  .get(
    '/#Action=GetIpamDiscoveredAccounts',
    getActionGetIpamDiscoveredAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIpamDiscoveredAccounts',
    postActionGetIpamDiscoveredAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
