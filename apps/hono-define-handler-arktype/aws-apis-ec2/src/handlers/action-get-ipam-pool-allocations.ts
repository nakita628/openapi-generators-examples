import { Hono } from 'hono'
import {
  getActionGetIpamPoolAllocationsHandler,
  postActionGetIpamPoolAllocationsHandler,
} from '../routes'

export const actionGetIpamPoolAllocationsHandler = new Hono()
  .get(
    '/#Action=GetIpamPoolAllocations',
    getActionGetIpamPoolAllocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIpamPoolAllocations',
    postActionGetIpamPoolAllocationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
