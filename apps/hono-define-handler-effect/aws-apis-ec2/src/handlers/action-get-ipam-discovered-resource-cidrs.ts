import { Hono } from 'hono'
import {
  getActionGetIpamDiscoveredResourceCidrsHandler,
  postActionGetIpamDiscoveredResourceCidrsHandler,
} from '../routes'

export const actionGetIpamDiscoveredResourceCidrsHandler = new Hono()
  .get(
    '/#Action=GetIpamDiscoveredResourceCidrs',
    getActionGetIpamDiscoveredResourceCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIpamDiscoveredResourceCidrs',
    postActionGetIpamDiscoveredResourceCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
