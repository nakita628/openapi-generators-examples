import { Hono } from 'hono'
import {
  getActionGetIpamResourceCidrsHandler,
  postActionGetIpamResourceCidrsHandler,
} from '../routes'

export const actionGetIpamResourceCidrsHandler = new Hono()
  .get(
    '/#Action=GetIpamResourceCidrs',
    getActionGetIpamResourceCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetIpamResourceCidrs',
    postActionGetIpamResourceCidrsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
