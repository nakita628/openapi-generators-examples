import { Hono } from 'hono'
import {
  getActionReleaseIpamPoolAllocationHandler,
  postActionReleaseIpamPoolAllocationHandler,
} from '../routes'

export const actionReleaseIpamPoolAllocationHandler = new Hono()
  .get(
    '/#Action=ReleaseIpamPoolAllocation',
    getActionReleaseIpamPoolAllocationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReleaseIpamPoolAllocation',
    postActionReleaseIpamPoolAllocationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
