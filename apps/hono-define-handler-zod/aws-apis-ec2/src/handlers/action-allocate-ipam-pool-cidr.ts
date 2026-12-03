import { Hono } from 'hono'
import {
  getActionAllocateIpamPoolCidrHandler,
  postActionAllocateIpamPoolCidrHandler,
} from '../routes'

export const actionAllocateIpamPoolCidrHandler = new Hono()
  .get(
    '/#Action=AllocateIpamPoolCidr',
    getActionAllocateIpamPoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AllocateIpamPoolCidr',
    postActionAllocateIpamPoolCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
