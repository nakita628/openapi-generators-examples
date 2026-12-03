import { Hono } from 'hono'
import { getActionGetIpamPoolCidrsHandler, postActionGetIpamPoolCidrsHandler } from '../routes'

export const actionGetIpamPoolCidrsHandler = new Hono()
  .get(
    '/#Action=GetIpamPoolCidrs',
    getActionGetIpamPoolCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIpamPoolCidrs',
    postActionGetIpamPoolCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
