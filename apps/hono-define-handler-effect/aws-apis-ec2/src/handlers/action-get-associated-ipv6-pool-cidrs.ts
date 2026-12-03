import { Hono } from 'hono'
import {
  getActionGetAssociatedIpv6PoolCidrsHandler,
  postActionGetAssociatedIpv6PoolCidrsHandler,
} from '../routes'

export const actionGetAssociatedIpv6PoolCidrsHandler = new Hono()
  .get(
    '/#Action=GetAssociatedIpv6PoolCidrs',
    getActionGetAssociatedIpv6PoolCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAssociatedIpv6PoolCidrs',
    postActionGetAssociatedIpv6PoolCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
